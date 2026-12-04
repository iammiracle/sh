from django.db import models
from django.utils.translation import gettext_lazy as _

from product.models import Product


class EmailSubscribers(models.Model):
    name = models.CharField(max_length=255, null=True, blank=True)
    email = models.EmailField(_("email"), null=False, blank=False, unique=True)


class StockNotification(models.Model):
    name = models.CharField(max_length=255, null=True, blank=True)
    email = models.EmailField(_("email"), null=False, blank=False)
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, null=True, blank=True
    )

    class Meta:
        unique_together = (("email", "product"),)
