"""
OrderLine serializer with server-owned unit_price and price_subtotal.
"""
from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from account.decorators import is_store_merchant
from order.constants import OrderStatus
from order.models import Order, OrderLine
from product.models import Product


class OrderLineSerializer(serializers.ModelSerializer):
    """OrderLine serializer with server-owned unit_price and price_subtotal."""

    order = serializers.UUIDField(write_only=True)
    product = serializers.UUIDField(write_only=True, required=True)

    class Meta:
        model = OrderLine
        exclude = ("id", "created_at")
        read_only_fields = (
            "unit_price",
            "price_subtotal",
            "discount",
            "tax_rate",
            "currency",
            "quantity_delivered",
            "quantity_invoiced",
            "discount_type",
        )
        extra_kwargs = {"product": {"required": True}}

    @staticmethod
    def validate_product(product):
        try:
            obj = Product.objects.get(uuid=product)
            if obj.qty_on_hand < 1:
                raise serializers.ValidationError("Product out of stock")
            return obj
        except Product.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Product id") from e

    def validate_order(self, order):
        try:
            obj = Order.objects.get(uuid=order)
        except Order.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Order id") from e

        if obj.status != OrderStatus.DRAFT:
            raise serializers.ValidationError("Only draft orders can be modified.")

        request = self.context.get("request")
        user = getattr(request, "user", None)
        store = getattr(request, "tenant", None)
        is_merchant = is_store_merchant(user, store)

        # Guest orders are addressed by their unguessable UUID, which acts as
        # the guest session capability. Authenticated orders stay owner-checked.
        if obj.user_id is None:
            return obj
        if obj.user_id != getattr(user, "id", None) and not is_merchant:
            raise serializers.ValidationError(
                "This order does not belong to the user."
            )
        return obj

    @staticmethod
    def validate_quantity(quantity):
        if quantity is None or quantity < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return quantity

    @staticmethod
    def _server_price(product):
        if product.price is None:
            raise serializers.ValidationError(
                f"Product '{product.name}' does not have a price."
            )
        unit_price = Decimal(str(product.price))
        if unit_price < 0:
            raise serializers.ValidationError(
                f"Product '{product.name}' has an invalid price."
            )
        return unit_price

    @transaction.atomic
    def create(self, validated_data):
        order = validated_data.pop("order")
        product = validated_data.pop("product")
        quantity = validated_data.get("quantity", 1)

        if quantity is None or quantity < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")

        # Re-read with a row lock so concurrent changes cannot oversell.
        product = Product.objects.select_for_update().get(pk=product.pk)
        if product.qty_on_hand < quantity:
            raise serializers.ValidationError("Product out of stock")
        if product.currency_code and product.currency_code.upper() != order.currency.upper():
            raise serializers.ValidationError(
                (
                    f"Product '{product.name}' is priced in "
                    f"{product.currency_code}, not {order.currency}."
                )
            )

        unit_price = self._server_price(product)
        price_subtotal = unit_price * quantity

        order_line = OrderLine.objects.filter(order=order, product=product).first()
        if order_line:
            order_line.quantity = quantity
            order_line.currency = order.currency
            order_line.unit_price = unit_price
            order_line.price_subtotal = price_subtotal
            order_line.save(
                update_fields=[
                    "quantity",
                    "currency",
                    "unit_price",
                    "price_subtotal",
                ]
            )
        else:
            order_line = OrderLine.objects.create(
                order=order,
                product=product,
                quantity=quantity,
                currency=order.currency,
                unit_price=unit_price,
                price_subtotal=price_subtotal,
                discount=Decimal("0.00"),
                tax_rate=Decimal("0.00"),
            )

        order.get_total_price()
        return order_line

    @transaction.atomic
    def update(self, instance, validated_data):
        if instance.order.status != OrderStatus.DRAFT:
            raise serializers.ValidationError(
                "Only draft order lines can be modified."
            )
        quantity = validated_data.get("quantity", instance.quantity)
        if quantity is None or quantity < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")

        product = Product.objects.select_for_update().get(pk=instance.product_id)
        if product.qty_on_hand < quantity:
            raise serializers.ValidationError("Product out of stock")

        unit_price = self._server_price(product)
        instance.quantity = quantity
        instance.currency = instance.order.currency
        instance.unit_price = unit_price
        instance.price_subtotal = unit_price * quantity
        instance.save(
            update_fields=[
                "quantity",
                "currency",
                "unit_price",
                "price_subtotal",
            ]
        )
        instance.order.get_total_price()
        return instance
