"""
Payment serializers
"""
import json
import requests
from rest_framework import serializers

from payment.models import Payment, Payout
from account.models import Customer
from order.models import Order
from tenant.models import Tenant, Domain, Store
from django.conf import settings
from django_tenants.middleware import TenantMainMiddleware

class PaymentSerializer(serializers.ModelSerializer):
    """
    Payment serializer
    """
    customer = serializers.UUIDField(write_only=True, required=False)
    order = serializers.UUIDField(write_only=True, required=False)

    class Meta:
        model = Payment
        exclude = ('created_at', 'modified_at')

    @staticmethod
    def validate_customer(customer):
        try:
            return Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Customer UUID') from e

    @staticmethod
    def validate_order(order):
        try:
            return Order.objects.get(uuid=order)
        except Order.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Order UUID') from e

    def create(self, validated_data):
        customer = validated_data.pop('customer') if validated_data.get('customer') else None
        order = validated_data.pop('order') if validated_data.get('order') else None

        try:
            payment = Payment.objects.create(customer=customer, **validated_data, order=order)
        except Payment.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Payment') from e
        return payment


class PayoutSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payout
        exclude = ('sub_account_code', 'sub_account_id', 'is_primary')

    def _get_store_info(self):
        request = self.context.get("request")
        store = Store.objects.get(tenant__schema_name=request.tenant)
        user = request.user
        return store, user


    def create(self, validated_data):
        existing_payout = Payout.objects.all().first()
        if existing_payout and existing_payout.sub_account_id:
            sub_account_code, sub_account_id, account_holder_name, account_bank_name = self.make_the_update_call(validated_data, existing_payout.sub_account_id)
            setattr(existing_payout, 'sub_account_code', sub_account_code)
            setattr(existing_payout, 'sub_account_id', sub_account_id)
            setattr(existing_payout, 'account_holder_name', account_holder_name)
            setattr(existing_payout, 'account_bank_name', account_bank_name)
            existing_payout.save()
            return existing_payout
        elif existing_payout and not existing_payout.sub_account_id:
            sub_account_code, sub_account_id, account_holder_name, account_bank_name = self.make_the_create_call(validated_data)
            existing_payout.sub_account_code = sub_account_code
            existing_payout.sub_account_id = sub_account_id
            existing_payout.account_holder_name = account_holder_name
            existing_payout.account_bank_name = account_bank_name
            existing_payout.save()
            return existing_payout
        else:
            sub_account_code, sub_account_id, account_holder_name, account_bank_name = self.make_the_create_call(validated_data)
            validated_data['sub_account_code'] = sub_account_code
            validated_data['sub_account_id'] = sub_account_id
            validated_data['account_holder_name'] = account_holder_name
            validated_data['account_bank_name'] = account_bank_name
            return super().create(validated_data)

    def make_the_create_call(self, validated_data):
        payload, headers = self._flw_call(validated_data)
        try:
            api_url_call = 'https://api.flutterwave.com/v3/subaccounts'
            sub_account_resp = requests.post(api_url_call, headers=headers, data=json.dumps(payload))
            json_sub_account_resp = sub_account_resp.json()

            if json_sub_account_resp['status'] == 'success':
                sub_account_code = json_sub_account_resp['data']['subaccount_id']
                sub_account_id = json_sub_account_resp['data']['id']
                account_holder_name = json_sub_account_resp['data']['full_name']
                account_bank_name = json_sub_account_resp['data']['bank_name']
                return sub_account_code, sub_account_id, account_holder_name, account_bank_name
            raise Exception(json_sub_account_resp.get('message'))
        except Exception as e:
            raise Exception(e)


    def make_the_update_call(self, validated_data, sub_account_id):
        payload, headers = self._flw_call(validated_data)
        try:
            api_url_call = 'https://api.flutterwave.com/v3/subaccounts/%s' % sub_account_id
            sub_account_resp = requests.put(api_url_call, headers=headers, data=json.dumps(payload))
            json_sub_account_resp = sub_account_resp.json()

            if json_sub_account_resp['status'] == 'success':
                sub_account_code = json_sub_account_resp['data']['subaccount_id']
                sub_account_id = json_sub_account_resp['data']['id']
                account_holder_name = json_sub_account_resp['data']['full_name']
                account_bank_name = json_sub_account_resp['data']['bank_name']
                return sub_account_code, sub_account_id, account_holder_name, account_bank_name
            raise Exception(json_sub_account_resp.get('message'))
        except Exception as e:
            raise Exception(e)


    def _get_store_info(self):
        request = self.context.get("request")
        store = Store.objects.get(tenant__schema_name=request.tenant)
        user = request.user
        return store, user


    def _flw_call(self, validated_data):
        store_info, user_info = self._get_store_info()
        payload = {
            'account_number': validated_data.get('account_number'),
            'account_bank': validated_data.get('account_bank_code'),
            'business_name': store_info.business_name,
            'business_email': store_info.business_email,
            'business_contact': f'{user_info.first_name} {user_info.last_name}',
            'business_contact_mobile': user_info.phone_number,
            'business_mobile': store_info.phone_number,
            'country': validated_data.get('account_country'),
            'split_type': 'percentage',
            'split_value': 0.02,
        }
        headers = {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer %s' % settings.FLW_SECRET_KEY
        }
        return payload, headers