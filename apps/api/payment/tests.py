"""Payment webhook tests, including tenant-schema resolution."""
import json
from typing import Any, cast
from unittest.mock import patch

from django.test import RequestFactory, override_settings
from django_tenants.test.cases import TenantTestCase

from order.constants import OrderStatus
from order.models import Order
from payment.models import Payment
from payment.views import flutterwave_webhook


class FlutterwaveWebhookTests(TenantTestCase):
    def setUp(self):
        self.order = Order.objects.create(
            currency="NGN",
            total_price=5000,
            status=OrderStatus.DRAFT,
        )

    def _request(self, *, include_store=True):
        meta = {"order_uuid": str(self.order.uuid)}
        if include_store:
            meta["store_uuid"] = str(cast(Any, self.tenant).uuid)
        payload = {
            "event": "charge.completed",
            "data": {
                "id": 999,
                "status": "successful",
                "tx_ref": str(self.order.uuid),
                "meta": meta,
            },
        }
        return RequestFactory().post(
            "/webhooks/flutterwave/",
            data=json.dumps(payload),
            content_type="application/json",
            HTTP_VERIF_HASH="test-webhook-hash",
        )

    @override_settings(
        FLW_WEBHOOK_SECRET_HASH="test-webhook-hash",
        FLW_SECRET_KEY="FLWSECK_TEST-secret",
    )
    @patch("payment.views.verify_flutterwave_transaction")
    def test_valid_webhook_records_payment_in_the_tenant_schema(self, mock_verify):
        mock_verify.return_value = {
            "provider_transaction_id": "999",
            "tx_ref": str(self.order.uuid),
            "currency": "NGN",
            "total": 5000,
            "captured_amount": 5000,
            "charged_amount": 5000,
            "app_fee": 0,
            "merchant_fee": 0,
            "payment_method_type": "card",
            "narration": "Test payment",
            "extra_data": "{}",
        }

        response = flutterwave_webhook(self._request())

        self.assertEqual(response.status_code, 200)
        self.assertEqual(Payment.objects.count(), 1)
        self.order.refresh_from_db()
        self.assertEqual(self.order.status, OrderStatus.CONFIRMED)

    @override_settings(FLW_WEBHOOK_SECRET_HASH="test-webhook-hash")
    def test_webhook_without_store_reference_is_rejected(self):
        response = flutterwave_webhook(self._request(include_store=False))
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Payment.objects.count(), 0)
