"""GraphQL rate limiting tests."""
import json
from typing import Any, cast

from django.core.cache import cache
from django_tenants.test.cases import TenantTestCase

from account.models import User


class GraphQLRateLimitTests(TenantTestCase):
    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            email="rate-limit@example.com",
            password="Password!123",
        )
        self.host = cast(Any, self.domain).domain
        self.origin = f"http://{self.host}"

    def _login(self):
        return self.client.post(
            "/graphql/",
            data=json.dumps(
                {
                    "operationName": "Login",
                    "query": (
                        "mutation Login($email: String!, $password: String!) { "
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
