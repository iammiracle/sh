"""Browser auth path tests: HttpOnly cookies instead of JSON tokens."""
import json
from typing import Any, cast

from django.core.cache import cache
from django_tenants.test.cases import TenantTestCase

from account.models import User
from shbackend.auth_exchange import issue_auth_code


class BrowserAuthCookieTests(TenantTestCase):
    """The browser auth path uses HttpOnly cookies, not JSON tokens."""

    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            email="browser-auth@example.com",
            password="Password!123",
        )
        self.host = cast(Any, self.domain).domain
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
