"""Health check middleware tests (/healthz/ and /readyz/ bypass tenant resolution)."""
import json
from unittest.mock import MagicMock, patch

from django.http import HttpResponse
from django.test import RequestFactory, SimpleTestCase

from shbackend.middleware import HealthCheckMiddleware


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
