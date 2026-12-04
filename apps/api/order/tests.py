"""
Order serializer tests.

These run against PostgreSQL (the same database as the rest of the suite) and
exercise the server-owned pricing rules that the GraphQL API relies on.
"""
from decimal import Decimal
from types import SimpleNamespace
from typing import Any, cast

from django.contrib.auth.models import AnonymousUser
from django_tenants.test.cases import TenantTestCase
from rest_framework import serializers as drf_serializers

from account.models import User
from customer.models import Customer
from order.models import Order
from order.schema.query import OrderQuery
from order.serializers import OrderSerializer
from product.constants import ProductType
from product.models import Product
from shipping.models import Shipping


class OrderCreationTests(TenantTestCase):
    def setUp(self):
        self.product = Product.objects.create(
            name="Test product",
            slug="test-product",
            type=ProductType.STORABLE,
            price=Decimal("100.00"),
            currency_code="NGN",
            stock=10,
        )
        self.shipping = Shipping.objects.create(
            name="Lagos delivery", price=Decimal("500.00")
        )
        self.request = SimpleNamespace(
            tenant=SimpleNamespace(store_currency="NGN"),
        )

    def _serializer(self, **overrides):
        data = {
            "currency": "USD",
            "shipping": str(self.shipping.uuid),
            "order_lines": [
                {
                    "product": str(self.product.uuid),
                    "quantity": 2,
                    # A forged client price must be ignored.
                    "unit_price": 1,
                }
            ],
        }
        data.update(overrides)
        return OrderSerializer(data=data, context={"request": self.request})

    def test_create_uses_server_price_and_store_currency(self):
        serializer = self._serializer()
        self.assertTrue(serializer.is_valid(), serializer.errors)

        order = cast(Order, serializer.save())

        self.assertEqual(order.currency, "NGN")
        self.assertEqual(order.status, "draft")
        self.assertEqual(order.total_price, Decimal("700.0"))

        line = cast(Any, order).lines.get()
        self.assertEqual(line.currency, "NGN")
        self.assertEqual(line.unit_price, Decimal("100.0"))
        self.assertEqual(line.price_subtotal, Decimal("200.0"))

    def test_create_rejects_a_product_without_a_price(self):
        self.product.price = None
        self.product.save(update_fields=["price"])

        serializer = self._serializer()
        self.assertTrue(serializer.is_valid(), serializer.errors)
        with self.assertRaises(drf_serializers.ValidationError):
            serializer.save()
        self.assertFalse(Order.objects.exists())

    def test_create_rejects_currency_mismatch(self):
        self.product.currency_code = "USD"
        self.product.save(update_fields=["currency_code"])

        serializer = self._serializer()
        self.assertTrue(serializer.is_valid(), serializer.errors)
        with self.assertRaises(drf_serializers.ValidationError):
            serializer.save()
        self.assertFalse(Order.objects.exists())


class GuestOrderQueryTests(TenantTestCase):
    def setUp(self):
        self.guest_order = Order.objects.create(
            currency="NGN",
            status="draft",
        )
        self.user = User.objects.create_user(
            email="guest-query-user@example.com",
            password="Password!123",
        )
        self.authenticated_order = Order.objects.create(
            currency="NGN",
            status="draft",
            user=self.user,
        )
        self.customer = Customer.objects.create(
            email="guest@example.com",
            first_name="Guest",
            last_name="Shopper",
            phone_number="+2348011111111",
        )
        self.linked_order = Order.objects.create(
            currency="NGN",
            status="draft",
            customer=self.customer,
        )
        self.query = OrderQuery()

    def _info(self, user):
        return SimpleNamespace(context=SimpleNamespace(user=user, tenant=self.tenant))

    def test_guest_order_uuid_is_the_guest_capability(self):
        order = self.query.resolve_get_guest_customer_order(
            self._info(AnonymousUser()), uuid=self.guest_order.uuid
        )
        self.assertEqual(order, self.guest_order)

    def test_guest_cannot_read_another_users_order(self):
        with self.assertRaises(PermissionError):
            self.query.resolve_get_guest_customer_order(
                self._info(AnonymousUser()), uuid=self.authenticated_order.uuid
            )

    def test_linked_guest_order_requires_the_customer_email(self):
        with self.assertRaises(PermissionError):
            self.query.resolve_get_guest_customer_order(
                self._info(AnonymousUser()), uuid=self.linked_order.uuid
            )
        with self.assertRaises(PermissionError):
            self.query.resolve_get_guest_customer_order(
                self._info(AnonymousUser()),
                uuid=self.linked_order.uuid,
                email="wrong@example.com",
            )

    def test_linked_guest_order_accepts_the_customer_email(self):
        order = self.query.resolve_get_guest_customer_order(
            self._info(AnonymousUser()),
            uuid=self.linked_order.uuid,
            email="  GUEST@example.com ",
        )
        self.assertEqual(order, self.linked_order)

    def test_guest_can_still_read_the_order_after_payment(self):
        self.guest_order.status = "confirmed"
        self.guest_order.save(update_fields=["status"])
        order = self.query.resolve_get_guest_customer_order(
            self._info(AnonymousUser()), uuid=self.guest_order.uuid
        )
        self.assertEqual(order, self.guest_order)
