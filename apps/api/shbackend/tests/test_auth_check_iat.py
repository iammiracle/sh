"""AuthCheckIat GraphQL middleware tests."""
import datetime
from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase
from graphql_jwt.exceptions import PermissionDenied

from account.constants import UserType
from shbackend.middleware import AuthCheckIat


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
        self.assertEqual(
            middleware.resolve(lambda *a, **kw: "field1", None, info), "field1"
        )
        self.assertEqual(
            middleware.resolve(lambda *a, **kw: "field2", None, info), "field2"
        )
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
