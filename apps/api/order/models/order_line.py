import uuid as uuid_generator
from decimal import Decimal
from typing import Optional

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator
from django.db import models

from order.constants import DiscountValueType, OrderStatus
from order.querysets import OrderLineQueryset
from product.constants import ProductType
from product.models import Product

from .order import Order


class OrderLine(models.Model):
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    order = models.ForeignKey(
        Order, related_name='lines', editable=False, on_delete=models.CASCADE
    )
    product = models.ForeignKey(
        Product,
        related_name='order_lines',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
    )
    quantity = models.IntegerField(validators=[MinValueValidator(1)])
    quantity_delivered = models.IntegerField(
        validators=[MinValueValidator(0)], default=0
    )
    quantity_invoiced = models.IntegerField(
        validators=[MinValueValidator(0)], default=0
    )
    currency = models.CharField(
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH
    )
    tax_rate = models.DecimalField(
        max_digits=5, decimal_places=4, default=Decimal('0.0')
    )

    unit_price = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
    )
    price_subtotal = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=0.0
    )
    discount = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=0.0
    )
    discount_type = models.CharField(
        max_length=10,
        choices=DiscountValueType.choices,
        default=DiscountValueType.FIXED,
    )

    objects = models.Manager.from_queryset(OrderLineQueryset)()

    class Meta:
        ordering = ("created_at", "id")

    @property
    def quantity_undelivered(self):
        return self.quantity - self.quantity_delivered

    @property
    def quantity_uninvoiced(self):
        return self.quantity - self.quantity_invoiced

    @property
    def is_digital(self) -> Optional[bool]:
        """Whether the ordered product is a digital product."""
        if self.product is None:
            return None
        return self.product.type == ProductType.DIGITAL

    def delete(self, *args, **kwargs):
        if self.order.status not in (OrderStatus.DRAFT, OrderStatus.CANCELED):
            raise ValidationError(
                "Cannot delete a line from a confirmed or fulfilled order"
            )
        return super().delete(*args, **kwargs)
