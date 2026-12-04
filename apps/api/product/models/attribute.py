"""
Attribute and variant models.
"""
from decimal import Decimal

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _

from .product import Product


class Attribute(models.Model):
    """
    Attribute
    """

    name = models.CharField(_("name"), max_length=150)

    class Meta:
        verbose_name = _("attribute")
        verbose_name_plural = _("attributes")

    def __str__(self) -> str:
        return self.name


class AttributeValue(models.Model):
    """
    Attribute value
    """

    attribute = models.ForeignKey(
        Attribute,
        on_delete=models.CASCADE,
        related_name="values",
        verbose_name=_("attribute"),
    )
    value = models.TextField()

    class Meta:
        verbose_name = _("attribute value")
        verbose_name_plural = _("attributes values")

    def __str__(self) -> str:
        return self.value


class ProductAttributeLine(models.Model):
    product = models.OneToOneField(
        Product, on_delete=models.CASCADE, verbose_name=_("product")
    )
    attribute_values = models.ManyToManyField(AttributeValue, blank=True)

    class Meta:
        verbose_name = _("product attribute line")
        verbose_name_plural = _("product attribute lines")


class ProductVariant(models.Model):
    """
    Product variant
    """

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="variants",
        verbose_name=_("product"),
    )
    attribute_values = models.ManyToManyField(AttributeValue, blank=True)
    extra_price = models.DecimalField(
        _("price"),
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=Decimal("0.0"),
    )
    attribute_line = models.ForeignKey(
        ProductAttributeLine, on_delete=models.CASCADE, null=True, blank=True
    )

    class Meta:
        verbose_name = _("product variant")
        verbose_name_plural = _("product variants")

    def __str__(self) -> str:
        return f"{self.product.name} ({self.attribute_values.count()})"
