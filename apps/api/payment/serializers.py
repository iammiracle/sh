"""
Payment serializers
"""
import json

import requests
from django.conf import settings
from django.db import transaction
from rest_framework import serializers

from account.decorators import is_store_merchant
from customer.models import Customer
from order.models import Order
from payment import constants
from payment.flutterwave import (
    PaymentVerificationError,
    verify_flutterwave_transaction,
)
from payment.models import Payment, Payout


class PaymentSerializer(serializers.ModelSerializer):
    """
    Payment serializer with server-side Flutterwave verification and idempotency.
    Clients cannot forge payment status, totals, or fees.
    """

    customer = serializers.UUIDField(write_only=True, required=False)
    order = serializers.UUIDField(write_only=True, required=True)
    tx_ref = serializers.CharField(required=True, max_length=512)
    transaction_id = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = Payment
        exclude = ("created_at", "modified_at")
        read_only_fields = (
            "status",
            "total",
            "captured_amount",
            "charged_amount",
            "app_fee",
            "merchant_fee",
            "currency",
            "payment_method_type",
            "provider_transaction_id",
            "extra_data",
        )

    @staticmethod
    def validate_customer(customer):
        try:
            return Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Customer UUID") from e

    @staticmethod
    def validate_order(order):
        try:
            return Order.objects.get(uuid=order)
        except Order.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Order UUID") from e

    @transaction.atomic
    def create(self, validated_data):
        request = self.context.get("request")
        user = getattr(request, "user", None)
        store = getattr(request, "tenant", None)

        order = validated_data.pop("order")
        customer_input = validated_data.pop("customer", None)
        customer = order.customer or customer_input
        tx_ref = validated_data.pop("tx_ref")
        transaction_id = validated_data.pop("transaction_id")
        narration = validated_data.pop("narration", None)

        # Strip any forged status/amount fields if passed outside Meta.read_only_fields
        for protected in (
            "status",
            "total",
            "captured_amount",
            "charged_amount",
            "app_fee",
            "merchant_fee",
            "currency",
            "provider_transaction_id",
        ):
            validated_data.pop(protected, None)

        # Ownership check: orders owned by a registered user can only be paid
        # by that user or a store merchant (never by an unauthenticated caller).
        if order.user_id is not None:
            if (
                user is None
                or not user.is_authenticated
                or (order.user_id != user.id and not is_store_merchant(user, store))
            ):
                raise serializers.ValidationError(
                    {"order": "You do not have permission to pay for this order."}
                )

        # Idempotency: a retry may return the existing payment, but only for
        # the same order. Never let a known tx_ref read or confirm another order.
        existing = Payment.objects.filter(tx_ref=tx_ref).first()
        if existing is not None:
            if existing.order_id != order.id:
                raise serializers.ValidationError(
                    {"tx_ref": "This transaction reference belongs to another order."}
                )
            return existing

        try:
            verified = verify_flutterwave_transaction(
                transaction_id=transaction_id,
                expected_tx_ref=tx_ref,
                expected_amount=order.total_price,
                expected_currency=order.currency,
                expected_store_uuid=getattr(store, "uuid", None),
                expected_order_uuid=order.uuid,
            )
        except PaymentVerificationError as exc:
            raise serializers.ValidationError({"payment": str(exc)}) from exc

        payment = Payment.objects.create(
            order=order,
            customer=customer,
            tx_ref=verified["tx_ref"],
            provider_transaction_id=verified["provider_transaction_id"],
            currency=verified["currency"],
            total=verified["total"],
            captured_amount=verified["captured_amount"],
            charged_amount=verified["charged_amount"],
            app_fee=verified["app_fee"],
            merchant_fee=verified["merchant_fee"],
            payment_method_type=verified["payment_method_type"],
            narration=narration or verified["narration"],
            extra_data=verified["extra_data"],
            status=constants.TransactionStatus.SUCCESS,
        )
        return payment


class PayoutSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payout
        exclude = ("sub_account_code", "sub_account_id", "is_primary")

    def _get_store_info(self):
        request = self.context["request"]
        store = request.tenant
        user = request.user
        return store, user

    def create(self, validated_data):
        existing_payout = Payout.objects.all().first()
        if existing_payout and existing_payout.sub_account_id:
            (
                sub_account_code,
                sub_account_id,
                account_holder_name,
                account_bank_name,
            ) = self.make_the_update_call(
                validated_data, existing_payout.sub_account_id
            )
            setattr(existing_payout, "sub_account_code", sub_account_code)
            setattr(existing_payout, "sub_account_id", sub_account_id)
            setattr(existing_payout, "account_holder_name", account_holder_name)
            setattr(existing_payout, "account_bank_name", account_bank_name)
            existing_payout.save()
            return existing_payout
        elif existing_payout and not existing_payout.sub_account_id:
            (
                sub_account_code,
                sub_account_id,
                account_holder_name,
                account_bank_name,
            ) = self.make_the_create_call(validated_data)
            existing_payout.sub_account_code = sub_account_code
            existing_payout.sub_account_id = sub_account_id
            existing_payout.account_holder_name = account_holder_name
            existing_payout.account_bank_name = account_bank_name
            existing_payout.save()
            return existing_payout
        else:
            (
                sub_account_code,
                sub_account_id,
                account_holder_name,
                account_bank_name,
            ) = self.make_the_create_call(validated_data)
            validated_data["sub_account_code"] = sub_account_code
            validated_data["sub_account_id"] = sub_account_id
            validated_data["account_holder_name"] = account_holder_name
            validated_data["account_bank_name"] = account_bank_name
            return super().create(validated_data)

    def make_the_create_call(self, validated_data):
        payload, headers = self._flw_call(validated_data)
        try:
            api_url_call = f"{settings.FLW_API_BASE_URL}/subaccounts"
            sub_account_resp = requests.post(
                api_url_call, headers=headers, data=json.dumps(payload)
            )
            json_sub_account_resp = sub_account_resp.json()

            if json_sub_account_resp["status"] == "success":
                sub_account_code = json_sub_account_resp["data"]["subaccount_id"]
                sub_account_id = json_sub_account_resp["data"]["id"]
                account_holder_name = json_sub_account_resp["data"]["full_name"]
                account_bank_name = json_sub_account_resp["data"]["bank_name"]
                return (
                    sub_account_code,
                    sub_account_id,
                    account_holder_name,
                    account_bank_name,
                )
            raise Exception(json_sub_account_resp.get("message"))
        except Exception as e:
            raise Exception(e)

    def make_the_update_call(self, validated_data, sub_account_id):
        payload, headers = self._flw_call(validated_data)
        try:
            api_url_call = f"{settings.FLW_API_BASE_URL}/subaccounts/{sub_account_id}"
            sub_account_resp = requests.put(
                api_url_call, headers=headers, data=json.dumps(payload)
            )
            json_sub_account_resp = sub_account_resp.json()

            if json_sub_account_resp["status"] == "success":
                sub_account_code = json_sub_account_resp["data"]["subaccount_id"]
                sub_account_id = json_sub_account_resp["data"]["id"]
                account_holder_name = json_sub_account_resp["data"]["full_name"]
                account_bank_name = json_sub_account_resp["data"]["bank_name"]
                return (
                    sub_account_code,
                    sub_account_id,
                    account_holder_name,
                    account_bank_name,
                )
            raise Exception(json_sub_account_resp.get("message"))
        except Exception as e:
            raise Exception(e)

    def _flw_call(self, validated_data):
        store_info, user_info = self._get_store_info()
        payload = {
            "account_number": validated_data.get("account_number"),
            "account_bank": validated_data.get("account_bank_code"),
            "business_name": store_info.name,
            "business_email": store_info.business_email,
            "business_contact": f"{user_info.first_name} {user_info.last_name}",
            "business_contact_mobile": user_info.phone_number,
            "business_mobile": store_info.phone_number,
            "country": validated_data.get("account_country"),
            "split_type": "percentage",
            "split_value": 0.02,
        }
        headers = {
            "Content-Type": "application/json",
            "Authorization": "Bearer %s" % settings.FLW_SECRET_KEY,
        }
        return payload, headers
