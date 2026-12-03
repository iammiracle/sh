"""Single-use auth exchange code tests."""
from concurrent.futures import ThreadPoolExecutor

from django.test import SimpleTestCase

from shbackend.auth_exchange import consume_auth_code, issue_auth_code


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
