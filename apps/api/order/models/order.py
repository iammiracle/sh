import uuid as uuid_generator
from decimal import Decimal
from operator import attrgetter

from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models
from django.utils.timezone import now
from django_measurement.models import MeasurementField
from measurement.measures import Weight

from order.constants import OrderStatus
from order.querysets import OrderQueryset
from sh_config.enums import OrderPermissions
from sh_config.units import WeightUnits


def get_order_number():
    last = Order.objects.all().order_by("-number").first()
    step = 1
    prefix = "S"
    if last:
        last_numer = (
            last.number
            if isinstance(last.number, int)
            else last.number.split(prefix)[-1]
        )
        return "%s%05d" % (prefix, int(last_numer) + step)
    else:
        return "%s%05d" % (prefix, step)


class Order(models.Model):
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    number = models.CharField(
        unique=True, default=get_order_number, editable=False, max_length=100
    )

    created_at = models.DateTimeField(default=now, editable=False)
    updated_at = models.DateTimeField(auto_now=True, editable=False, db_index=True)
    status = models.CharField(
        max_length=32,
        default=OrderStatus.DRAFT,
        choices=OrderStatus.choices,
        db_index=True,
    )
    user = models.ForeignKey(
        "account.User",
        blank=True,
        null=True,
        related_name="orders",
        on_delete=models.SET_NULL,
    )
    customer = models.ForeignKey(
        "customer.Customer",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="orders",
    )
    language_code = models.CharField(
        max_length=35,
        choices=settings.LANGUAGES,
        default=settings.LANGUAGE_CODE,
        blank=True,
    )
    tracking_id = models.CharField(max_length=36, blank=True, editable=False, null=True)

    billing_address = models.ForeignKey(
        "customer.Address",
        related_name="+",
        editable=False,
        null=True,
        on_delete=models.SET_NULL,
    )
    shipping_address = models.ForeignKey(
        "customer.Address",
        related_name="+",
        editable=False,
        null=True,
        on_delete=models.SET_NULL,
    )

    shipping = models.ForeignKey(
        "shipping.Shipping",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="shipping",
    )

    user_email = models.EmailField(blank=True, default="")
    original = models.ForeignKey(
        "self", null=True, blank=True, on_delete=models.SET_NULL
    )

    currency = models.CharField(
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH,
    )

    display_gross_prices = models.BooleanField(default=True)
    customer_note = models.TextField(blank=True, default="")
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
        default=0.0,
    )

    objects = models.Manager.from_queryset(OrderQueryset)()

    class Meta:
        ordering = ("-number",)
        permissions = ((OrderPermissions.MANAGE_ORDERS.codename, "Manage orders."),)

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
        return max(self.payments.all(), default=None, key=attrgetter("pk"))

    def is_shipping_required(self):
        return any(line.is_shipping_required for line in self.lines.all())

    def get_total_price(self):
        total_price = sum(
            (line.price_subtotal for line in self.lines.all()),
            Decimal("0.00"),
        )
        if self.shipping_id and self.shipping and self.shipping.price is not None:
            total_price += self.shipping.price
        self.total_price = total_price
        self.save(update_fields=["total_price"])
        return total_price

    def get_total_quantity(self):
        return sum([line.quantity for line in self.lines.all()])

    def is_draft(self):
        return self.status == OrderStatus.DRAFT

    def get_total_weight(self, _lines=None):
        return self.weight

    def delete(self, *args, **kwargs):
        if self.status in (OrderStatus.DRAFT, OrderStatus.CANCELED):
            return super().delete(*args, **kwargs)
        raise ValidationError("Cannot delete a confirmed or fulfilled order")

    # def save(self, *args, **kwargs):
    #     total_price = sum([x.price_subtotal for x in self.lines.all()])
    #     self.total_price = decimal.Decimal(total_price)
    #     super().save(*args, **kwargs)
