from decimal import Decimal
from operator import attrgetter
from re import match
from typing import Optional
from uuid import uuid4
import uuid as uuid_generator

from django.conf import settings
from django.core.validators import MinValueValidator
from django.db import connection, models
from django.db.models import JSONField  # type: ignore
from django.db.models import Max
from django.utils.timezone import now
from django_measurement.models import MeasurementField
from measurement.measures import Weight

from .constants import OrderStatus, FulfillmentStatus, DiscountValueType
from sh_config.enums import OrderPermissions
from sh_config.models import ModelWithMetadata
from sh_config.units import WeightUnits
from product.models import Product
from shipping.models import Shipping
import decimal

# Create your models here.
from order.querysets import OrderQueryset, OrderLineQueryset

from django.core.exceptions import ValidationError



def get_order_number():
    last = Order.objects.all().order_by('-number').first()
    step = 1
    prefix = 'S'
    if last:
        last_numer = last.number if isinstance(last.number, int) else last.number.split(prefix)[-1]
        return '%s%05d' % (prefix, int(last_numer) + step)
    else:
        return '%s%05d' % (prefix, step)


class Order(models.Model):
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    number = models.CharField(
        unique=True, default=get_order_number, editable=False, max_length=100
    )

    created_at = models.DateTimeField(default=now, editable=False)
    updated_at = models.DateTimeField(
        auto_now=True, editable=False, db_index=True
    )
    status = models.CharField(
        max_length=32,
        default=OrderStatus.DRAFT,
        choices=OrderStatus.choices,
    )
    user = models.ForeignKey(
        'account.User',
        blank=True,
        null=True,
        related_name='orders',
        on_delete=models.SET_NULL,
    )
    customer = models.ForeignKey(
        'account.Customer',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='orders',
    )
    language_code = models.CharField(
        max_length=35,
        choices=settings.LANGUAGES,
        default=settings.LANGUAGE_CODE,
        blank=True
    )
    tracking_id = models.CharField(max_length=36, blank=True, editable=False, null=True)

    billing_address = models.ForeignKey(
        'account.Address',
        related_name="+",
        editable=False,
        null=True,
        on_delete=models.SET_NULL,
    )
    shipping_address = models.ForeignKey(
        'account.Address',
        related_name="+",
        editable=False,
        null=True,
        on_delete=models.SET_NULL,
    )

    shipping = models.ForeignKey(
        'shipping.Shipping',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='shipping',
    )

    user_email = models.EmailField(blank=True, default="")
    original = models.ForeignKey(
        "self", null=True, blank=True, on_delete=models.SET_NULL
    )

    currency = models.CharField(
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH,
    )

    display_gross_prices = models.BooleanField(default=True)
    customer_note = models.TextField(blank=True, default='')
    weight = MeasurementField(
        measurement=Weight,
        unit_choices=WeightUnits.CHOICES,  # type: ignore
        default=0,
    )
    # redirect_url = models.URLField(blank=True, null=True)
    # search_document = models.TextField(blank=True, default='')

    total_price = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=0.0
    )

    objects = models.Manager.from_queryset(OrderQueryset)()

    class Meta:
        ordering = ("-number",)
        permissions = (
            (OrderPermissions.MANAGE_ORDERS.codename, "Manage orders."),
        )

    def get_customer_email(self):
        return self.user.email if self.user_id else self.user_email

    # def update_total_paid(self):
    #     self.total_paid_amount = (
    #         sum(self.payments.values_list("captured_amount", flat=True)) or 0
    #     )
    #     self.save(update_fields=["total_paid_amount", "updated_at"])

    def __repr__(self):
        return "<Order #%r>" % (self.number,)

    def __str__(self):
        return "#%s" % (self.number,)

    def get_last_payment(self):
        payments = [
            payment for payment in self.payments.all() if not payment.partial
        ]
        return max(payments, default=None, key=attrgetter("pk"))

    def is_shipping_required(self):
        return any(line.is_shipping_required for line in self.lines.all())

    def get_total_price(self):
        total_price = sum([x.price_subtotal for x in self.lines.all()])
        self.save(update_fields=["total_price"])
        return total_price


    def get_total_quantity(self):
        return sum([line.quantity for line in self.lines.all()])

    def is_draft(self):
        return self.status == OrderStatus.DRAFT


    def get_total_weight(self, _lines=None):
        return self.weight
    
    def delete(self, *args, **kwargs):
        if self.status == OrderStatus.DRAFT or self.status == OrderStatus.CANCELED:
            super(Order, self).delete()
        raise ValidationError("Can not delete this order")
        
    # def save(self, *args, **kwargs):
    #     total_price = sum([x.price_subtotal for x in self.lines.all()])
    #     self.total_price = decimal.Decimal(total_price)
    #     super().save(*args, **kwargs)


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
        """Check if a variant is digital and contains digital content."""
        if not self.variant:
            return None
        is_digital = self.variant.is_digital()
        has_digital = hasattr(self.variant, "digital_content")
        return is_digital and has_digital

    def delete(self, *args, **kwargs):
        if self.order.status == OrderStatus.DRAFT or self.order.status != OrderStatus.CANCELED:
            super(Order, self).delete()
        raise ValidationError("Can not delete this order")