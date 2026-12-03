"""
Payment HTTP endpoints (signed Flutterwave webhook).
"""
import json
import logging
import uuid as uuid_generator

from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django_tenants.utils import get_public_schema_name, tenant_context

from order.models import Order
from payment import constants
from payment.flutterwave import (
    PaymentVerificationError,
    verify_flutterwave_transaction,
    verify_webhook_signature,
)
from payment.models import Payment
from tenant.models import Store

logger = logging.getLogger(__name__)


def _resolve_store(request, meta):
    """Find the store that owns a webhook, from metadata or the request host."""
    store_uuid = meta.get("store_uuid") or meta.get("storeUUID")
    if store_uuid:
        try:
            store_uuid = uuid_generator.UUID(str(store_uuid))
        except (AttributeError, TypeError, ValueError):
            return None
        return (
            Store.objects.filter(uuid=store_uuid)
            .exclude(schema_name=get_public_schema_name())
            .first()
        )

    tenant = getattr(request, "tenant", None)
    if (
        tenant is not None
        and getattr(tenant, "schema_name", None)
        != get_public_schema_name()
    ):
        return tenant
    return None


def _resolve_order_uuid(meta, tx_ref):
    raw_uuid = meta.get("order_uuid") or meta.get("orderUUID") or tx_ref
    try:
        return uuid_generator.UUID(str(raw_uuid))
    except (AttributeError, TypeError, ValueError):
        return None


@csrf_exempt
@require_POST
def flutterwave_webhook(request):
    """
    Receive Flutterwave payment notifications, validate the `verif-hash`
    signature, re-verify the transaction with Flutterwave's API, and
    idempotently record the Payment + confirm the Order.

    The callback is global to the Flutterwave account, so it arrives on the
    public API host. The store is resolved from `meta.store_uuid` (or the
    request host when the webhook is configured per store), then the tenant
    schema is selected before any Order/Payment query.
    """
    if not verify_webhook_signature(request):
        return JsonResponse({"detail": "Invalid webhook signature."}, status=401)

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({"detail": "Invalid JSON payload."}, status=400)

    event = payload.get("event")
    data = payload.get("data") or {}
    if event != "charge.completed" or data.get("status") != "successful":
        return JsonResponse({"status": "ignored"}, status=200)

    tx_ref = data.get("tx_ref")
    transaction_id = data.get("id")
    if not tx_ref or not transaction_id:
        return JsonResponse(
            {"detail": "Missing tx_ref or transaction id."}, status=400
        )

    meta = data.get("meta") or {}
    store = _resolve_store(request, meta)
    order_uuid = _resolve_order_uuid(meta, tx_ref)
    if store is None or order_uuid is None:
        logger.warning(
            "Flutterwave webhook missing store/order reference (tx_ref=%s)",
            tx_ref,
        )
        return JsonResponse(
            {"detail": "Missing store or order reference."}, status=400
        )

    with tenant_context(store):
        if Payment.objects.filter(tx_ref=tx_ref).exists():
            return JsonResponse({"status": "already_processed"}, status=200)

        order = Order.objects.filter(uuid=order_uuid).first()
        if order is None:
            logger.warning(
                "Flutterwave webhook for unknown order (store=%s tx_ref=%s)",
                store.schema_name,
                tx_ref,
            )
            return JsonResponse({"detail": "Order not found."}, status=404)

        try:
            verified = verify_flutterwave_transaction(
                transaction_id=str(transaction_id),
                expected_tx_ref=tx_ref,
                expected_amount=order.total_price,
                expected_currency=order.currency,
                expected_store_uuid=store.uuid,
                expected_order_uuid=order.uuid,
            )
        except PaymentVerificationError as exc:
            logger.warning("Flutterwave webhook verification failed: %s", exc)
            return JsonResponse({"detail": str(exc)}, status=400)

        with transaction.atomic():
            Payment.objects.get_or_create(
                tx_ref=verified["tx_ref"],
                defaults={
                    "order": order,
                    "customer": order.customer,
                    "provider_transaction_id": verified["provider_transaction_id"],
                    "currency": verified["currency"],
                    "total": verified["total"],
                    "captured_amount": verified["captured_amount"],
                    "charged_amount": verified["charged_amount"],
                    "app_fee": verified["app_fee"],
                    "merchant_fee": verified["merchant_fee"],
                    "payment_method_type": verified["payment_method_type"],
                    "narration": verified["narration"],
                    "extra_data": verified["extra_data"],
                    "status": constants.TransactionStatus.SUCCESS,
                },
            )

    return JsonResponse({"status": "ok"}, status=200)
