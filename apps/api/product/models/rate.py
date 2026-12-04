"""
Product rate model.
"""
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.translation import gettext_lazy as _

from .product import Product


class ProductRate(models.Model):
    customer = models.ForeignKey("customer.Customer", models.CASCADE)
    product = models.ForeignKey(Product, models.CASCADE)
    rate = models.FloatField(
        validators=[MinValueValidator(1), MaxValueValidator(5)], default=1
    )
    comment = models.TextField(null=True, blank=True)
    updated_at = models.DateTimeField(_("updated_at"), auto_now=True, db_index=True)
