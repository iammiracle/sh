"""
Server-side Flutterwave transaction verification and webhook signature helpers.

Never trust browser-reported payment statuses or amounts: always verify
against Flutterwave's /transactions/{id}/verify endpoint using FLW_SECRET_KEY.
"""
import hmac
from decimal import Decimal

import requests
from django.conf import settings


class PaymentVerificationError(Exception):
    """Raised when Flutterwave cannot confirm a payment's status, ref, or amount."""


def verify_flutterwave_transaction(
    *,
    transaction_id: str,
    expected_tx_ref: str,
    expected_amount: Decimal,
    expected_currency: str,
) -> dict:
    """
    Call Flutterwave's verify API and confirm status, tx_ref, amount, and currency.
    Returns normalized verified payment fields on success.
    """
    if not settings.FLW_SECRET_KEY:
        raise PaymentVerificationError(
            "FLW_SECRET_KEY is not configured on the server."
        )

    url = f"{settings.FLW_API_BASE_URL.rstrip('/')}/transactions/{transaction_id}/verify"
    headers = {
        "Authorization": f"Bearer {settings.FLW_SECRET_KEY}",
        "Content-Type": "application/json",
    }

    try:
        response = requests.get(url, headers=headers, timeout=15)
        response.raise_for_status()
        payload = response.json()
    except (requests.RequestException, ValueError) as exc:
        raise PaymentVerificationError(
            f"Unable to verify transaction with Flutterwave: {exc}"
        ) from exc

    if payload.get("status") != "success":
        raise PaymentVerificationError(
            payload.get("message") or "Flutterwave verification failed."
        )

    data = payload.get("data") or {}
    if data.get("status") != "successful":
        raise PaymentVerificationError(
            f"Transaction status is '{data.get('status')}', expected 'successful'."
        )

    if data.get("tx_ref") != expected_tx_ref:
        raise PaymentVerificationError("Transaction reference mismatch.")

    verified_currency = (data.get("currency") or "").upper()
    if expected_currency and verified_currency != expected_currency.upper():
        raise PaymentVerificationError(
            f"Currency mismatch: got '{verified_currency}', expected '{expected_currency}'."
        )

    verified_amount = Decimal(str(data.get("amount", "0")))
    if verified_amount < expected_amount:
        raise PaymentVerificationError(
            f"Insufficient payment amount: got {verified_amount}, expected {expected_amount}."
        )

    return {
        "provider_transaction_id": str(data.get("id") or transaction_id),
        "tx_ref": data["tx_ref"],
        "currency": verified_currency or expected_currency,
        "total": verified_amount,
        "captured_amount": verified_amount,
        "charged_amount": Decimal(str(data.get("charged_amount", verified_amount))),
        "app_fee": Decimal(str(data.get("app_fee", "0"))),
        "merchant_fee": Decimal(str(data.get("merchant_fee", "0"))),
        "payment_method_type": data.get("payment_type") or "",
        "narration": data.get("narration") or "",
        "extra_data": str(data),
    }


def verify_webhook_signature(request) -> bool:
    """
    Validate Flutterwave's `verif-hash` header using constant-time comparison.
    """
    expected_hash = getattr(settings, "FLW_WEBHOOK_SECRET_HASH", "")
    received_hash = request.headers.get("verif-hash", "")
    if not expected_hash or not received_hash:
        return False
    return hmac.compare_digest(received_hash, expected_hash)
