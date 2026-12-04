import uuid as uuid_generator

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _

from shipping.constants import ShippingChoice

# Create your models here.


class Shipping(models.Model):
    name = models.CharField(_("name"), max_length=150)
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    show_estimated_delivery_days = models.BooleanField(default=False)
    estimated_delivery_days_from = models.CharField(
        max_length=10, null=True, blank=True
    )
    estimated_delivery_days_to = models.CharField(max_length=10, null=True, blank=True)
    price = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        null=True,
        blank=True,
    )
    description = models.TextField(max_length=250, null=True, blank=True)
    shipping_region = models.CharField(max_length=250, null=True, blank=True)
    shipping_type = models.CharField(
        max_length=50,
        choices=ShippingChoice.choices,
        default=ShippingChoice.FREE_SHIPPING,
    )
    visible_on_checkout = models.BooleanField(default=False)
