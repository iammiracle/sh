"""
Order & OrderLine serializers with server-side pricing and state-machine enforcement.

Clients cannot set order status, total_price, or line unit_price/discount.
All prices are looked up from Product on the server using Decimal arithmetic.
"""
from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from account.decorators import is_store_merchant
from customer.models import Address, Customer
from order.models import Order, OrderLine
from product.models import Product
from shipping.models import Shipping

from .constants import OrderStatus

ALLOWED_MERCHANT_STATUS_TRANSITIONS = {
    OrderStatus.DRAFT: {OrderStatus.CANCELED},
    OrderStatus.CONFIRMED: {OrderStatus.PACKED, OrderStatus.SHIPPED},
    OrderStatus.PACKED: {OrderStatus.SHIPPED, OrderStatus.DELIVERED},
    OrderStatus.SHIPPED: {OrderStatus.DELIVERED},
    OrderStatus.DELIVERED: {OrderStatus.RETURNED},
    OrderStatus.RETURNED: set(),
    OrderStatus.CANCELED: set(),
}


class OrderSerializer(serializers.ModelSerializer):
    """Order serializer with server-owned pricing and status transitions."""

    order_lines = serializers.ListField(write_only=True, required=True)
    customer = serializers.UUIDField(write_only=True, required=False)
    billing_address = serializers.UUIDField(write_only=True, required=False)
    shipping_address = serializers.UUIDField(write_only=True, required=False)
    tracking_id = serializers.CharField(write_only=True, required=False)
    shipping = serializers.UUIDField(write_only=True, required=False)
    language_code = serializers.CharField(
        write_only=True, required=False, default="en"
    )

    class Meta:
        model = Order
        exclude = ("id", "number", "created_at", "updated_at")
        # Currency, owner and totals are server-owned. Clients may send them
        # for backwards compatibility, but they are ignored.
        read_only_fields = ("total_price", "currency", "user")

    def _ensure_owned_or_guest(self, owner_user_id, error_message):
        if owner_user_id is None:
            return
        request = self.context.get("request")
        user = getattr(request, "user", None)
        store = getattr(request, "tenant", None)
        if (
            user is None
            or not user.is_authenticated
            or (
                owner_user_id != user.id
                and not is_store_merchant(user, store)
            )
        ):
            raise serializers.ValidationError(error_message)

    def _validate_address(self, address_uuid, error_message):
        try:
            address = Address.objects.select_related("customer").get(
                uuid=address_uuid
            )
        except Address.DoesNotExist as e:
            raise serializers.ValidationError(error_message) from e
        self._ensure_owned_or_guest(address.user_id, error_message)
        if address.customer is not None:
            self._ensure_owned_or_guest(
                address.customer.user_id, error_message
            )
        return address

    def validate_billing_address(self, billing_address):
        return self._validate_address(
            billing_address, "Invalid Billing Address"
        )

    def validate_shipping_address(self, shipping_address):
        return self._validate_address(
            shipping_address, "Invalid Shipping Address"
        )

    @staticmethod
    def validate_shipping(shipping):
        try:
            return Shipping.objects.get(uuid=shipping)
        except Shipping.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Shipping Option") from e

    def validate_customer(self, customer):
        try:
            customer_obj = Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError("Invalid customer id") from e
        self._ensure_owned_or_guest(
            customer_obj.user_id, "Invalid customer id"
        )
        return customer_obj

    @transaction.atomic
    def create(self, validated_data):
        order_lines = validated_data.pop("order_lines")
        if not order_lines:
            raise serializers.ValidationError(
                {"order_lines": "An order must contain at least one item."}
            )

        # Clients can never create an order in a paid/confirmed state or override totals.
        validated_data.pop("status", None)
        validated_data.pop("total_price", None)
        validated_data.pop("currency", None)
        validated_data.pop("user", None)

        request = self.context.get("request")
        request_user = getattr(request, "user", None)
        owner = (
            request_user
            if (request_user is not None and request_user.is_authenticated)
            else None
        )
        store = getattr(request, "tenant", None)
        currency = (getattr(store, "store_currency", None) or "NGN").upper()

        customer = validated_data.pop("customer", None)
        billing_address = validated_data.pop("billing_address", None)
        shipping_address = validated_data.pop("shipping_address", None)
        shipping = validated_data.pop("shipping", None)

        order = Order.objects.create(
            user=owner,
            customer=customer,
            billing_address=billing_address,
            shipping_address=shipping_address,
            shipping=shipping,
            status=OrderStatus.DRAFT,
            currency=currency,
            **validated_data,
        )

        for raw_line in order_lines:
            product_uuid = raw_line.get("product")
            quantity = raw_line.get("quantity", 1)
            if not isinstance(quantity, int) or quantity < 1:
                raise serializers.ValidationError(
                    {"order_lines": "Quantity must be a positive integer."}
                )

            try:
                product = Product.objects.select_for_update().get(uuid=product_uuid)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError("Invalid Product id") from e

            if product.qty_on_hand < quantity:
                raise serializers.ValidationError(
                    f"Product '{product.name}' does not have enough stock."
                )
            if product.price is None:
                raise serializers.ValidationError(
                    f"Product '{product.name}' does not have a price."
                )
            if product.currency_code and product.currency_code.upper() != currency:
                raise serializers.ValidationError(
                    (
                        f"Product '{product.name}' is priced in "
                        f"{product.currency_code}, not {currency}."
                    )
                )

            unit_price = Decimal(str(product.price))
            if unit_price < 0:
                raise serializers.ValidationError(
                    f"Product '{product.name}' has an invalid price."
                )
            price_subtotal = unit_price * quantity

            OrderLine.objects.create(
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
        return order

    def update(self, instance, validated_data):
        # Never allow client-supplied totals, currency, owner or customer
        # overrides. A customer changes their own draft order, not its owner.
        request = self.context.get("request")
        user = getattr(request, "user", None)
        store = getattr(request, "tenant", None)
        is_merchant = is_store_merchant(user, store)

        if not is_merchant and instance.status != OrderStatus.DRAFT:
            raise serializers.ValidationError(
                {"status": "Only draft orders can be modified."}
            )

        validated_data.pop("order_lines", None)
        validated_data.pop("total_price", None)
        validated_data.pop("currency", None)
        validated_data.pop("user", None)
        if not is_merchant:
            validated_data.pop("tracking_id", None)
        customer = validated_data.pop("customer", None)
        # A guest may link the customer created during checkout to their
        # ownerless draft order. Ownership of the order does not change, and a
        # merchant can still correct it.
        if customer is not None and (is_merchant or instance.user_id is None):
            validated_data["customer"] = customer

        new_status = validated_data.get("status")
        if new_status and new_status != instance.status:
            if not is_merchant:
                raise serializers.ValidationError(
                    {"status": "Only store merchants can update order status."}
                )
            allowed = ALLOWED_MERCHANT_STATUS_TRANSITIONS.get(
                instance.status, set()
            )
            if new_status not in allowed:
                raise serializers.ValidationError(
                    {
                        "status": (
                            f"Cannot transition order from '{instance.status}' "
                            f"to '{new_status}'."
                        )
                    }
                )

        instance = super().update(instance, validated_data)
        # Shipping can change without touching lines; keep the stored total in sync.
        instance.get_total_price()
        return instance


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
