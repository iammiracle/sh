"""
Core infrastructure tests for shbackend:
- HealthCheckMiddleware (/healthz/ and /readyz/ bypassing tenant resolution)
- Celery namespace configuration
- AuthCheckIat GraphQL middleware
"""
import datetime
import json
from concurrent.futures import ThreadPoolExecutor
from decimal import Decimal
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import MagicMock, patch

from django.conf import settings
from django.core.cache import cache
from django.db import models
from django.http import HttpResponse
from django.test import RequestFactory, SimpleTestCase, override_settings
from django_tenants.test.cases import TenantTestCase
from graphql import parse, validate
from graphql_jwt.exceptions import PermissionDenied

from account.constants import UserType
from account.models import User
from payment.flutterwave import (
    PaymentVerificationError,
    verify_flutterwave_transaction,
)
from payment.views import flutterwave_webhook
from shbackend.auth_exchange import consume_auth_code, issue_auth_code
from shbackend.celery import app as celery_app
from shbackend.graphql import (
    DepthLimitRule,
    FieldLimitRule,
    NoIntrospectionRule,
    validation_rules,
)
from shbackend.middleware import AuthCheckIat, HealthCheckMiddleware
from shbackend.schema import schema
from tenant.models import Store


class HealthCheckMiddlewareTests(SimpleTestCase):
    def setUp(self):
        self.factory = RequestFactory()
        self.downstream = MagicMock(return_value=HttpResponse("downstream"))
        self.middleware = HealthCheckMiddleware(self.downstream)

    def test_liveness_bypasses_downstream_and_unknown_host(self):
        request = self.factory.get("/healthz/", HTTP_HOST="127.0.0.1:8000")
        response = self.middleware(request)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(json.loads(response.content), {"status": "ok"})
        self.downstream.assert_not_called()

    def test_liveness_without_trailing_slash(self):
        request = self.factory.get("/healthz", HTTP_HOST="10.0.0.42")
        response = self.middleware(request)

        self.assertEqual(response.status_code, 200)
        self.downstream.assert_not_called()

    @patch("shbackend.middleware.connection")
    def test_readiness_returns_200_when_db_ok(self, mock_connection):
        mock_cursor = MagicMock()
        mock_connection.cursor.return_value.__enter__.return_value = mock_cursor

        request = self.factory.get("/readyz/", HTTP_HOST="127.0.0.1:8000")
        response = self.middleware(request)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            json.loads(response.content),
            {"status": "ready", "database": "ok"},
        )
        mock_cursor.execute.assert_called_once_with("SELECT 1")
        self.downstream.assert_not_called()

    @patch("shbackend.middleware.connection")
    def test_readiness_returns_503_when_db_fails(self, mock_connection):
        mock_connection.cursor.side_effect = RuntimeError("connection refused")

        request = self.factory.get("/readyz/", HTTP_HOST="127.0.0.1:8000")
        response = self.middleware(request)

        self.assertEqual(response.status_code, 503)
        self.assertEqual(
            json.loads(response.content),
            {"status": "unavailable", "database": "error"},
        )
        self.downstream.assert_not_called()

    def test_non_health_path_forwards_to_downstream(self):
        request = self.factory.get("/graphql/")
        response = self.middleware(request)

        self.assertEqual(response.content, b"downstream")
        self.downstream.assert_called_once_with(request)


class CeleryConfigTests(SimpleTestCase):
    def test_celery_reads_django_celery_namespace(self):
        self.assertEqual(celery_app.conf.broker_url, settings.CELERY_BROKER_URL)
        self.assertEqual(
            celery_app.conf.result_backend, settings.CELERY_RESULT_BACKEND
        )
        self.assertEqual(celery_app.conf.task_serializer, "json")


class AuthCheckIatTests(SimpleTestCase):
    def _make_info(self, user, token=None):
        context = SimpleNamespace(user=user)
        if token is not None:
            context.META = {"HTTP_AUTHORIZATION": f"JWT {token}"}
        else:
            context.META = {}
        return SimpleNamespace(context=context)

    @patch("shbackend.middleware.jwt_decode")
    @patch("shbackend.token_revocation.access_token", return_value="fake-jwt")
    def test_rejects_stale_token_for_client_user(self, _mock_auth, mock_decode):
        now = datetime.datetime(2026, 11, 20, 12, 0, 0, tzinfo=datetime.timezone.utc)
        older = now - datetime.timedelta(minutes=5)
        mock_decode.return_value = {"origIat": older.timestamp()}

        user = SimpleNamespace(
            is_authenticated=True,
            user_type=UserType.CLIENT,
            last_jwt_iat=now,
        )
        info = self._make_info(user, token="fake-jwt")
        middleware = AuthCheckIat()

        with self.assertRaises(PermissionDenied):
            middleware.resolve(lambda *a, **kw: "ok", None, info)

    @patch("shbackend.middleware.jwt_decode")
    @patch("shbackend.token_revocation.access_token", return_value="fake-jwt")
    def test_allows_fresh_token_and_caches_per_request(self, _mock_auth, mock_decode):
        now = datetime.datetime(2026, 11, 20, 12, 0, 0, tzinfo=datetime.timezone.utc)
        mock_decode.return_value = {"origIat": now.timestamp()}

        user = SimpleNamespace(
            is_authenticated=True,
            user_type=UserType.CLIENT,
            last_jwt_iat=now,
        )
        info = self._make_info(user, token="fake-jwt")
        middleware = AuthCheckIat()

        # Simulate multiple field resolvers in the same GraphQL request
        self.assertEqual(middleware.resolve(lambda *a, **kw: "field1", None, info), "field1")
        self.assertEqual(middleware.resolve(lambda *a, **kw: "field2", None, info), "field2")
        self.assertEqual(mock_decode.call_count, 1)

    @patch("shbackend.middleware.jwt_decode")
    @patch("shbackend.token_revocation.access_token", return_value="fake-jwt")
    def test_skips_customer_users(self, _mock_auth, mock_decode):
        user = SimpleNamespace(
            is_authenticated=True,
            user_type=UserType.CUSTOMER,
            last_jwt_iat=datetime.datetime.now(tz=datetime.timezone.utc),
        )
        info = self._make_info(user, token="fake-jwt")
        middleware = AuthCheckIat()

        self.assertEqual(middleware.resolve(lambda *a, **kw: "ok", None, info), "ok")
        mock_decode.assert_not_called()


class GraphQLValidationTests(SimpleTestCase):
    def test_depth_limit_rejects_deep_documents(self):
        document = parse("{ myUserInfo { customer { addressSet { city } } } }")
        shallow = type(
            "ShallowDepthLimitRule", (DepthLimitRule,), {"max_depth": 2}
        )
        errors = validate(
            schema.graphql_schema,
            document,
            [shallow],
        )
        self.assertTrue(errors)
        self.assertIn("too deep", errors[0].message)

    def test_field_limit_rejects_wide_documents(self):
        document = parse("{ myUserInfo { email firstName lastName } }")
        limited = type("TwoFieldLimitRule", (FieldLimitRule,), {"max_fields": 2})
        errors = validate(schema.graphql_schema, document, [limited])
        self.assertTrue(errors)
        self.assertIn("too many fields", errors[0].message.lower())

    def test_depth_limit_follows_named_fragments(self):
        document = parse(
            """
            query { ...A }
            fragment A on Query { myUserInfo { ...B } }
            fragment B on UserType { customer { ...C } }
            fragment C on CustomerType { addressSet { city } }
            """
        )
        shallow = type(
            "ShallowDepthLimitRule", (DepthLimitRule,), {"max_depth": 2}
        )
        errors = validate(schema.graphql_schema, document, [shallow])
        self.assertTrue(errors)
        self.assertIn("too deep", errors[0].message)

    def test_field_limit_counts_expanded_fragments(self):
        document = parse(
            """
            query {
              a: myUserInfo { ...U }
              b: myUserInfo { ...U }
            }
            fragment U on UserType { email firstName }
            """
        )
        limited = type("FourFieldLimitRule", (FieldLimitRule,), {"max_fields": 4})
        errors = validate(schema.graphql_schema, document, [limited])
        self.assertTrue(errors)
        self.assertIn("too many fields", errors[0].message.lower())

    def test_introspection_rule_rejects_schema_fields(self):
        document = parse("{ __schema { queryType { name } } }")
        errors = validate(
            schema.graphql_schema,
            document,
            [NoIntrospectionRule],
        )
        self.assertTrue(errors)
        self.assertIn("introspection", errors[0].message.lower())

    def test_production_rules_disable_introspection(self):
        # The test runner forces DEBUG=False, matching production.
        self.assertIn(NoIntrospectionRule, validation_rules())
        with override_settings(DEBUG=True):
            self.assertNotIn(NoIntrospectionRule, validation_rules())


class GraphQLRateLimitTests(TenantTestCase):
    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            email="rate-limit@example.com",
            password="Password!123",
        )
        self.host = self.domain.domain
        self.origin = f"http://{self.host}"

    def _login(self):
        return self.client.post(
            "/graphql/",
            data=json.dumps(
                {
                    "operationName": "Login",
                    "query": (
                        'mutation Login($email: String!, $password: String!) { '
                        "tokenAuth(email: $email, password: $password) { "
                        "user { email } } }"
                    ),
                    "variables": {
                        "email": "rate-limit@example.com",
                        "password": "Password!123",
                    },
                }
            ),
            content_type="application/json",
            HTTP_HOST=self.host,
            HTTP_ORIGIN=self.origin,
        )

    def test_login_attempts_are_rate_limited_per_address(self):
        for _ in range(20):
            self.assertEqual(self._login().status_code, 200)
        response = self._login()
        self.assertEqual(response.status_code, 429)
        self.assertIn("Too many attempts", response.json()["detail"])

    def test_comment_and_spoofed_operation_name_cannot_bypass_rate_limit(self):
        query = (
            "# leading comment\n"
            "mutation NotLogin { "
            'tokenAuth(email: "rate-limit@example.com", password: "Password!123") { '
            "user { email } } }"
        )
        for _ in range(20):
            resp = self.client.post(
                "/graphql/",
                data=json.dumps({"operationName": "NotLogin", "query": query}),
                content_type="application/json",
                HTTP_HOST=self.host,
                HTTP_ORIGIN=self.origin,
            )
            self.assertEqual(resp.status_code, 200)
        blocked = self.client.post(
            "/graphql/",
            data=json.dumps({"operationName": "NotLogin", "query": query}),
            content_type="application/json",
            HTTP_HOST=self.host,
            HTTP_ORIGIN=self.origin,
        )
        self.assertEqual(blocked.status_code, 429)

    def test_aliased_mutations_consume_one_token_per_alias(self):
        aliases = " ".join(
            f'a{i}: tokenAuth(email: "rate-limit@example.com", password: "Password!123") {{ user {{ email }} }}'
            for i in range(21)
        )
        response = self.client.post(
            "/graphql/",
            data=json.dumps({"query": f"mutation {{ {aliases} }}"}),
            content_type="application/json",
            HTTP_HOST=self.host,
            HTTP_ORIGIN=self.origin,
        )
        self.assertEqual(response.status_code, 429)


class BrowserAuthCookieTests(TenantTestCase):
    """The browser auth path uses HttpOnly cookies, not JSON tokens."""

    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            email="browser-auth@example.com",
            password="Password!123",
        )
        self.host = self.domain.domain
        self.origin = f"http://{self.host}"

    def _post(self, query, origin=None):
        return self.client.post(
            "/graphql/",
            data=json.dumps({"query": query}),
            content_type="application/json",
            HTTP_HOST=self.host,
            HTTP_ORIGIN=origin or self.origin,
        )

    def _login(self):
        response = self._post(
            """
            mutation {
              tokenAuth(email: "browser-auth@example.com", password: "Password!123") {
                user { email }
                authCode
              }
            }
            """
        )
        self.assertEqual(response.status_code, 200)
        self.assertIn("sh_access", response.cookies)
        self.assertIn("sh_refresh", response.cookies)
        self.assertTrue(response.cookies["sh_access"]["httponly"])
        self.assertTrue(response.cookies["sh_refresh"]["httponly"])
        data = response.json()["data"]["tokenAuth"]
        self.assertNotIn("token", data)
        self.assertNotIn("refreshToken", data)
        self.assertTrue(data["authCode"])
        return response

    def test_token_auth_sets_http_only_cookies_and_hides_tokens(self):
        self._login()

    def test_introspection_is_disabled_outside_debug(self):
        response = self._post("{ __schema { queryType { name } } }")
        self.assertEqual(response.status_code, 400)
        self.assertIn(
            "introspection",
            response.json()["errors"][0]["message"].lower(),
        )

    def test_deep_queries_are_rejected_before_execution(self):
        nested = (
            "{ allProducts { category "
            + "{ children " * 12
            + "{ name }"
            + " }" * 12
            + " } }"
        )
        response = self._post(nested)
        self.assertEqual(response.status_code, 400)
        self.assertIn("too deep", response.json()["errors"][0]["message"])

    def test_cookie_authenticates_a_graphql_query(self):
        self._login()
        response = self._post("{ myUserInfo { email } }")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json()["data"]["myUserInfo"]["email"],
            "browser-auth@example.com",
        )

    def test_exchange_code_sets_cookies_without_returning_tokens(self):
        code = issue_auth_code(self.user.id)
        response = self._post(
            f'''
            mutation {{
              exchangeAuthCode(code: "{code}") {{
                user {{ email }}
              }}
            }}
            '''
        )
        self.assertEqual(response.status_code, 200)
        self.assertIn("sh_access", response.cookies)
        self.assertIn("sh_refresh", response.cookies)
        self.assertNotIn("token", response.json()["data"]["exchangeAuthCode"])
        self.assertNotIn("refreshToken", response.json()["data"]["exchangeAuthCode"])

        profile = self._post("{ myUserInfo { email } }")
        self.assertEqual(profile.status_code, 200)
        self.assertEqual(
            profile.json()["data"]["myUserInfo"]["email"],
            "browser-auth@example.com",
        )

    def test_cookie_mutation_from_foreign_origin_is_rejected(self):
        self._login()
        response = self._post(
            "mutation { logout { ok } }", origin="https://evil.example"
        )
        self.assertEqual(response.status_code, 403)
        self.assertIn("CSRF", response.json()["detail"])

    def test_authorization_header_does_not_bypass_cookie_origin_check(self):
        self._login()
        response = self.client.post(
            "/graphql/",
            data=json.dumps({"query": "mutation { logout { ok } }"}),
            content_type="application/json",
            HTTP_HOST=self.host,
            HTTP_ORIGIN="https://evil.example",
            HTTP_AUTHORIZATION="JWT not-a-real-token",
        )
        self.assertEqual(response.status_code, 403)
        self.assertIn("CSRF", response.json()["detail"])

    def test_logout_clears_both_cookies(self):
        self._login()
        response = self._post("mutation { logout { ok } }")
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["data"]["logout"]["ok"])
        self.assertEqual(self.client.cookies["sh_access"].value, "")
        self.assertEqual(self.client.cookies["sh_refresh"].value, "")

    def test_logout_revokes_the_access_token(self):
        login = self._login()
        access = login.cookies["sh_access"].value
        self._post("mutation { logout { ok } }")

        self.client.cookies["sh_access"] = access
        response = self._post("{ myUserInfo { email } }")
        self.assertEqual(response.status_code, 200)
        self.assertIn(
            "Use the new token",
            [error["message"] for error in response.json()["errors"]],
        )

    def test_logout_revokes_the_refresh_token(self):
        login = self._login()
        refresh = login.cookies["sh_refresh"].value
        self._post("mutation { logout { ok } }")

        # Put the old cookie back and try to use it after logout.
        self.client.cookies["sh_refresh"] = refresh
        response = self._post("mutation { refreshToken { payload } }")
        self.assertEqual(response.status_code, 200)
        self.assertIsNone(response.json()["data"]["refreshToken"])
        self.assertIn(
            "Invalid refresh token",
            [error["message"] for error in response.json()["errors"]],
        )


class GraphQLSchemaSecurityTests(SimpleTestCase):
    """
    Regression tests ensuring GraphQL types enforce explicit field allowlists
    and cannot leak PII, private metadata, or writable payment forgery fields.
    """

    def test_store_type_blocks_owner_and_membership_traversal(self):
        store_fields = set(schema.graphql_schema.type_map["StoreType"].fields.keys())
        for forbidden in ("owner", "memberships", "schemaName", "isActive"):
            self.assertNotIn(forbidden, store_fields)

    def test_shipping_type_blocks_order_reverse_relation(self):
        shipping_fields = set(
            schema.graphql_schema.type_map["ShippingType"].fields.keys()
        )
        self.assertNotIn("shipping", shipping_fields)
        self.assertNotIn("id", shipping_fields)

    def test_product_type_blocks_private_metadata_and_order_traversal(self):
        product_fields = set(
            schema.graphql_schema.type_map["ProductGraphqlType"].fields.keys()
        )
        for forbidden in (
            "privateMetadata",
            "orderLines",
            "stocknotificationSet",
            "productrateSet",
            "searchVector",
        ):
            self.assertNotIn(forbidden, product_fields)

    def test_product_rate_blocks_customer_pii(self):
        rate_fields = set(
            schema.graphql_schema.type_map["ProductRateType"].fields.keys()
        )
        self.assertNotIn("customer", rate_fields)

    def test_user_type_blocks_sensitive_fields(self):
        user_fields = set(schema.graphql_schema.type_map["UserType"].fields.keys())
        for forbidden in (
            "password",
            "nin",
            "notes",
            "lastJwtIat",
            "ownedStores",
            "storeMemberships",
            "refreshTokens",
        ):
            self.assertNotIn(forbidden, user_fields)

    def test_user_type_exposes_only_store_scoped_relations(self):
        # These are safe because every UserType entry point is self-scoped or
        # merchant-only; they are store-scoped reverse relations, not global.
        user_fields = set(schema.graphql_schema.type_map["UserType"].fields.keys())
        for allowed in ("customer", "addressSet", "orders"):
            self.assertIn(allowed, user_fields)

    def test_payment_input_rejects_client_forged_status_and_amounts(self):
        payment_input_fields = set(
            schema.graphql_schema.type_map["PaymentInput"].fields.keys()
        )
        for forbidden in (
            "status",
            "total",
            "capturedAmount",
            "chargedAmount",
            "appFee",
            "merchantFee",
        ):
            self.assertNotIn(forbidden, payment_input_fields)
        self.assertIn("transactionId", payment_input_fields)
        self.assertIn("txRef", payment_input_fields)


class PaymentSecurityTests(SimpleTestCase):
    @override_settings(
        FLW_SECRET_KEY="FLWSECK_TEST-secret",
        FLW_API_BASE_URL="https://api.flutterwave.com/v3",
    )
    @patch("payment.flutterwave.requests.get")
    def test_verify_rejects_underpaid_amount(self, mock_get):
        mock_response = MagicMock()
        mock_response.json.return_value = {
            "status": "success",
            "data": {
                "id": 999,
                "status": "successful",
                "tx_ref": "tx-123",
                "amount": 100,
                "currency": "NGN",
            },
        }
        mock_get.return_value = mock_response

        with self.assertRaises(PaymentVerificationError):
            verify_flutterwave_transaction(
                transaction_id="999",
                expected_tx_ref="tx-123",
                expected_amount=Decimal("5000.00"),
                expected_currency="NGN",
            )

    @override_settings(
        FLW_SECRET_KEY="FLWSECK_TEST-secret",
        FLW_API_BASE_URL="https://api.flutterwave.com/v3",
    )
    @patch("payment.flutterwave.requests.get")
    def test_verify_rejects_tx_ref_mismatch(self, mock_get):
        mock_response = MagicMock()
        mock_response.json.return_value = {
            "status": "success",
            "data": {
                "id": 999,
                "status": "successful",
                "tx_ref": "tx-other",
                "amount": 5000,
                "currency": "NGN",
            },
        }
        mock_get.return_value = mock_response

        with self.assertRaises(PaymentVerificationError):
            verify_flutterwave_transaction(
                transaction_id="999",
                expected_tx_ref="tx-123",
                expected_amount=Decimal("5000.00"),
                expected_currency="NGN",
            )

    @override_settings(
        FLW_SECRET_KEY="FLWSECK_TEST-secret",
        FLW_API_BASE_URL="https://api.flutterwave.com/v3",
    )
    def test_verify_rejects_malformed_transaction_id(self):
        with self.assertRaises(PaymentVerificationError):
            verify_flutterwave_transaction(
                transaction_id="../../subaccounts",
                expected_tx_ref="tx-123",
                expected_amount=Decimal("5000.00"),
                expected_currency="NGN",
            )

    @override_settings(
        FLW_SECRET_KEY="FLWSECK_TEST-secret",
        FLW_API_BASE_URL="https://api.flutterwave.com/v3",
    )
    @patch("payment.flutterwave.requests.get")
    def test_verify_rejects_store_uuid_mismatch(self, mock_get):
        mock_response = MagicMock()
        mock_response.json.return_value = {
            "status": "success",
            "data": {
                "id": 999,
                "status": "successful",
                "tx_ref": "order-1",
                "amount": 5000,
                "currency": "NGN",
                "meta": {
                    "store_uuid": "store-a",
                    "order_uuid": "order-1",
                },
            },
        }
        mock_get.return_value = mock_response

        with self.assertRaises(PaymentVerificationError):
            verify_flutterwave_transaction(
                transaction_id="999",
                expected_tx_ref="order-1",
                expected_amount=Decimal("5000.00"),
                expected_currency="NGN",
                expected_store_uuid="store-b",
                expected_order_uuid="order-1",
            )

    @override_settings(FLW_WEBHOOK_SECRET_HASH="expected-secret-hash")
    def test_webhook_rejects_invalid_signature(self):
        factory = RequestFactory()
        request = factory.post(
            "/webhooks/flutterwave/",
            data=json.dumps({"event": "charge.completed"}),
            content_type="application/json",
            HTTP_VERIF_HASH="wrong-hash",
        )
        response = flutterwave_webhook(request)
        self.assertEqual(response.status_code, 401)


class StoreDeletionProtectionTests(SimpleTestCase):
    def test_store_owner_uses_protect_and_auto_drop_schema_is_false(self):
        owner_field = Store._meta.get_field("owner")
        self.assertIs(owner_field.remote_field.on_delete, models.PROTECT)
        self.assertFalse(Store.auto_drop_schema)


class AuthExchangeCodeTests(SimpleTestCase):
    def test_code_is_single_use_and_rejects_replay(self):
        code = issue_auth_code(42)
        self.assertIsNotNone(code)
        self.assertEqual(consume_auth_code(code), 42)
        # Replaying the same code must fail
        self.assertIsNone(consume_auth_code(code))

    def test_unknown_or_empty_code_returns_none(self):
        self.assertIsNone(consume_auth_code(""))
        self.assertIsNone(consume_auth_code("nonexistent-code"))

    def test_concurrent_exchange_only_succeeds_once(self):
        code = issue_auth_code(42)
        with ThreadPoolExecutor(max_workers=2) as pool:
            results = list(pool.map(lambda _: consume_auth_code(code), range(2)))

        self.assertEqual(results.count(42), 1)
        self.assertEqual(results.count(None), 1)


class GraphQLDocumentContractTests(SimpleTestCase):
    """Every frontend .gql document must validate against the API schema."""

    def test_frontend_documents_match_schema(self):
        apps_dir = Path(settings.BASE_DIR).parent
        documents = [
            path
            for path in apps_dir.rglob("*.gql")
            if "node_modules" not in path.parts and ".next" not in path.parts
        ]
        self.assertTrue(documents, "No frontend GraphQL documents found")

        failures = []
        for path in sorted(documents):
            errors = validate(
                schema.graphql_schema, parse(path.read_text(encoding="utf-8"))
            )
            if errors:
                failures.append(
                    f"{path.relative_to(apps_dir)}: "
                    + "; ".join(error.message for error in errors)
                )

        self.assertEqual(failures, [], "\n".join(failures))
