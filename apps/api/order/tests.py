"""
Order serializer tests.

These run against PostgreSQL (the same database as the rest of the suite) and
exercise the server-owned pricing rules that the GraphQL API relies on.
"""
from decimal import Decimal
from types import SimpleNamespace

from django_tenants.test.cases import TenantTestCase
from rest_framework import serializers as drf_serializers

from order.models import Order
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
            price=100.0,
            currency_code="NGN",
            stock=10,
        )
        self.shipping = Shipping.objects.create(name="Lagos delivery", price=500.0)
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

        order = serializer.save()

        self.assertEqual(order.currency, "NGN")
        self.assertEqual(order.status, "draft")
        self.assertEqual(order.total_price, Decimal("700.0"))

        line = order.lines.get()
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
