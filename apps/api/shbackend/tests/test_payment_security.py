"""Flutterwave payment verification and webhook signature tests."""
import json
from decimal import Decimal
from unittest.mock import MagicMock, patch

from django.test import RequestFactory, SimpleTestCase, override_settings

from payment.flutterwave import (
    PaymentVerificationError,
    verify_flutterwave_transaction,
)
from payment.views import flutterwave_webhook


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
