"""
Product rate serializer.
"""
from django.db.models.query_utils import Q
from django.utils.html import escape
from rest_framework import serializers

from customer.models import Customer
from order.constants import OrderStatus
from order.models import OrderLine
from product.models import Product, ProductRate


class ProductRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductRate
        exclude = ("id",)

    customer = serializers.UUIDField(write_only=True, required=True)
    product = serializers.UUIDField(write_only=True, required=True)

    @staticmethod
    def validate_product(product) -> Product:
        try:
            product_instance = Product.objects.get(uuid=product)
        except Product.DoesNotExist as e:
            raise serializers.ValidationError("Invalid id") from e
        return product_instance

    def validate_customer(self, customer) -> Customer:
        try:
            customer_instance = Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError("Invalid id") from e
        from account.decorators import is_store_merchant

        request = self.context.get("request")
        user = getattr(request, "user", None)
        store = getattr(request, "tenant", None)
        if (
            user is None
            or not user.is_authenticated
            or (
                customer_instance.user_id != user.id
                and not is_store_merchant(user, store)
            )
        ):
            raise serializers.ValidationError("Invalid id")
        return customer_instance

    def create(self, validated_data):
        if validated_data.get("comment"):
            validated_data["comment"] = escape(validated_data.get("comment"))
        try:
            product_rate = ProductRate.objects.get(
                customer=validated_data.get("customer"),
                product=validated_data.get("product"),
            )
            product_rate.rate = validated_data.get("rate") or product_rate.rate
            product_rate.comment = validated_data.get("comment") or product_rate.comment
            product_rate.save()
            return product_rate
        except ProductRate.DoesNotExist:
            has_purchased = OrderLine.objects.filter(
                ~Q(order__status=OrderStatus.DRAFT),
                product=validated_data.get("product"),
                order__customer=validated_data.get("customer"),
            ).exists()
            if not has_purchased:
                raise serializers.ValidationError("Can't rate this product")
            return super().create(validated_data)
