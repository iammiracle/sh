"""
Product model.
"""
import uuid as uuid_generator
from random import randint

from django.conf import settings
from django.contrib.postgres.search import SearchVectorField
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Sum
from django.utils.text import slugify
from django.utils.translation import gettext_lazy as _
from versatileimagefield.fields import VersatileImageField

from order.constants import OrderStatus
from product import ProductMediaTypes
from product.constants import ProductType
from seo.models import SEO
from sh_config.enums import ProductPermissions
from sh_config.models import ModelWithMetadata
from sh_config.units import ALL_UNITS

from .catalog import Category, Tag


class ProductsQueryset(models.QuerySet):
    pass


class Product(ModelWithMetadata, SEO):
    """
    Product model
    """

    name = models.CharField(_('name'), max_length=250)
    description = models.TextField(_('description'), blank=True, null=True)
    slug = models.SlugField(
        _('slug'), max_length=255, unique=True, allow_unicode=True
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        blank=True,
        null=True,
        verbose_name=_('category'),
    )
    created_at = models.DateTimeField(
        _('created_at'), auto_now_add=True, db_index=True
    )
    updated_at = models.DateTimeField(
        _('updated_at'), auto_now=True, db_index=True
    )
    charge_taxes = models.BooleanField(_('charge_taxes'), default=True)
    rating = models.FloatField(_('rating'), null=True, blank=True)
    price = models.FloatField(_('price'), null=True, blank=True)
    type = models.CharField(choices=ProductType.choices, max_length=250)
    image = VersatileImageField(
        _('image'), upload_to='product-images', blank=True, null=True
    )
    image_alt = models.CharField(_('image_alt'), max_length=128, blank=True)
    unit = models.CharField(
        _('unit'), max_length=20, choices=ALL_UNITS, null=True, blank=True
    )
    search_document = models.TextField(blank=True, default="")
    search_vector = SearchVectorField(blank=True, null=True)
    currency_code = models.CharField(
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH
    )
    sku = models.CharField(max_length=50, unique=True, null=True, blank=True)
    stock = models.PositiveIntegerField(_('stock'), default=0)
    tags = models.ManyToManyField(Tag, blank=True, verbose_name=_('tags'))

    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )

    objects = models.Manager.from_queryset(ProductsQueryset)()

    class Meta:
        verbose_name = _('product')
        verbose_name_plural = _('products')
        permissions = (
            (ProductPermissions.MANAGE_PRODUCTS.codename, "Manage Products."),
        )

    @property
    def qty_on_hand(self):
        sold = (
            self.order_lines.filter(product=self)
            .exclude(order__status__in=[OrderStatus.DRAFT, OrderStatus.CANCELED])
            .aggregate(total=Sum("quantity"))["total"]
            or 0
        )
        return max(0, self.stock - sold)

    def save(self, *args, **kwargs):
        if not self.slug:
            slug = slugify(self.name)
            try:
                Product.objects.get(slug=slug)
                slug += f"-{str(randint(1, 10000))}"
            except Product.DoesNotExist:
                pass
            self.slug = slug
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        if self.order_lines.filter(order__status=OrderStatus.CONFIRMED).exists():
            raise ValidationError(
                "Cannot delete a product that has confirmed orders"
            )
        return super().delete(*args, **kwargs)

    def __str__(self) -> str:
        return self.name

    def get_first_image(self):
        all_media = self.media.all()
        images = [
            media
            for media in all_media
            if media.type == ProductMediaTypes.IMAGE
        ]
        return images[0] if images else None

    @staticmethod
    def sort_by_attribute_fields() -> list:
        return ["concatenated_values_order", "concatenated_values", "name"]
