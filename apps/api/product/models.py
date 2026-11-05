"""
Product models
"""

import uuid as uuid_generator
import datetime
from random import randint

import pytz
from django.conf import settings
from django.contrib.postgres.search import SearchVectorField
from django.db import models, transaction
from django.db.models import (
    F,
    Q,
)
from django.db.models import JSONField  # type: ignore
from django.utils.text import slugify
from django.utils.translation import gettext_lazy as _
from django_countries.fields import CountryField
from django_measurement.models import MeasurementField
from measurement.measures import Weight
from versatileimagefield.fields import PPOIField, VersatileImageField

from product.constants import ProductType
from seo.models import SEO
from sh_config.enums import (
    OrderPermissions,
    ProductPermissions,
    PriceListPermissions,
)
from sh_config.models import ModelWithMetadata, SortableModel
from sh_config.translations import TranslationProxy
from sh_config.units import WeightUnits, ALL_UNITS
from . import ProductMediaTypes
from common.imagekit import upload_image
from django.core.validators import MinValueValidator, MaxValueValidator
from order.constants import OrderStatus 

MEDIA_TYPE = ['video', 'image']

ALL_PRODUCTS_PERMISSIONS = [
    # List of permissions, where each of them allows viewing all products
    # (including unpublished).
    OrderPermissions.MANAGE_ORDERS,
    ProductPermissions.MANAGE_PRODUCTS,
    PriceListPermissions.MANAGE_PRICELIST,
]


class Tag(models.Model):
    """
    Tag
    """

    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    tag = models.CharField(_('tag'), max_length=25, unique=True)

    class Meta:
        verbose_name = _('tag')
        verbose_name_plural = _('tags')

    def __str__(self):
        return self.tag


class Category(ModelWithMetadata, SEO):
    """
    Category
    """

    name = models.CharField(max_length=250)
    slug = models.SlugField(max_length=255, unique=True, allow_unicode=True)
    description = models.TextField(blank=True, null=True)
    parent = models.ForeignKey(
        'self',
        null=True,
        blank=True,
        related_name='children',
        on_delete=models.CASCADE,
    )
    image = VersatileImageField(
        upload_to="category-images", blank=True, null=True
    )
    image_alt = models.CharField(max_length=128, blank=True)
    imagekit_url = models.URLField(max_length=500, blank=True)
    imagekit_fileId = models.CharField(max_length=200, blank=True)
    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )

    class Meta:
        verbose_name = _('category')
        verbose_name_plural = _('Categories')

    def __str__(self):
        return self.name


class PriceList(models.Model):
    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    name = models.CharField(max_length=250)
    is_active = models.BooleanField(default=False)
    slug = models.SlugField(max_length=255, unique=True)
    currency_code = models.CharField(
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH
    )
    default_country = CountryField()

    class Meta:
        ordering = ('slug',)
        permissions = (
            (
                PriceListPermissions.MANAGE_PRICELIST.codename,
                "Manage Pricelist.",
            ),
        )

    def __str__(self):
        return self.slug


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

    def __str__(self):
        return self.name
    
    @property
    def qty_on_hand(self):
        product_with_lines = self.order_lines.all().filter(product=self).exclude(order__status='draft')
        qty_on_hand_ = self.stock - sum(line.quantity for line in product_with_lines)
        return max(0,qty_on_hand_)

    def save(self, *args, **kwargs):
        if not self.slug:
            slug = slugify(self.name)
            try:
                Product.objects.get(slug=slug)
                slug += f"-{str(randint(1, 10000))}"
            except Product.DoesNotExist:
                pass
            self.slug = slug
        super(Product, self).save()
        
    def delete(self, *args, **kwargs):
        order_lines = self.order_lines.all()
        if order_lines and order_lines.filter(order__status=OrderStatus.CONFIRMED,product=self):
            pass
        else:
            super(Product, self).delete()
        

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


class CollectionProduct(SortableModel):
    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    collection = models.ForeignKey(
        "Collection", related_name="collectionproduct", on_delete=models.CASCADE
    )
    product = models.ForeignKey(
        Product, related_name="collectionproduct", on_delete=models.CASCADE
    )

    class Meta:
        unique_together = (("collection", "product"),)

    def get_ordering_queryset(self):
        return self.product.collectionproduct.all()


class CollectionsQueryset(models.QuerySet):
    def published(self, channel_slug: str):
        today = datetime.datetime.now(pytz.UTC)
        return self.filter(
            Q(channel_listings__published_at__lte=today)
            | Q(channel_listings__published_at__isnull=True),
            channel_listings__channel__slug=str(channel_slug),
            channel_listings__channel__is_active=True,
            channel_listings__is_published=True,
        )

    # def visible_to_user(self, requestor: User, channel_slug: str):
    #     if has_one_of_permissions(requestor, ALL_PRODUCTS_PERMISSIONS):
    #         if channel_slug:
    #             return self.filter(channel_listings__channel__slug=str(channel_slug))
    #         return self.all()
    #     return self.published(channel_slug)


class Collection(SEO, ModelWithMetadata):
    name = models.CharField(max_length=250)
    slug = models.SlugField(max_length=255, unique=True, allow_unicode=True)
    products = models.ManyToManyField(
        Product,
        blank=True,
        related_name="collections",
        through=CollectionProduct,
        through_fields=("collection", "product"),
    )
    background_image = VersatileImageField(
        upload_to="collection-backgrounds", blank=True, null=True
    )
    background_image_alt = models.CharField(max_length=128, blank=True)
    bg_color = models.CharField(max_length=128, blank=True)
    description = models.TextField(blank=True, null=True)

    imagekit_url = models.URLField(max_length=500, blank=True)
    imagekit_fileId = models.CharField(max_length=300, blank=True)

    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )

    objects = models.Manager.from_queryset(CollectionsQueryset)()

    translated = TranslationProxy()

    def __str__(self) -> str:
        return self.name

class Attribute(models.Model):
    """
    Attribute
    """

    name = models.CharField(_('name'), max_length=150)

    class Meta:
        verbose_name = _('attribute')
        verbose_name_plural = _('attributes')

    def __str__(self) -> str:
        return self.name


class AttributeValue(models.Model):
    """
    Attribute value
    """

    attribute = models.ForeignKey(
        Attribute,
        on_delete=models.CASCADE,
        related_name='values',
        verbose_name=_('attribute'),
    )
    value = models.TextField()

    class Meta:
        verbose_name = _('attribute value')
        verbose_name_plural = _('attributes values')

    def __str__(self) -> str:
        return self.value


class ProductAttributeLine(models.Model):
    product = models.OneToOneField(
        Product, on_delete=models.CASCADE, verbose_name=_('product')
    )
    attribute_values = models.ManyToManyField(AttributeValue, blank=True)

    class Meta:
        verbose_name = _('product attribute line')
        verbose_name_plural = _('product attribute lines')


class ProductVariant(models.Model):
    """
    Product variant
    """

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='variants',
        verbose_name=_('product'),
    )
    attribute_values = models.ManyToManyField(AttributeValue, blank=True)
    extra_price = models.FloatField(_('price'), default=0.0)
    attribute_line = models.ForeignKey(
        ProductAttributeLine, on_delete=models.CASCADE, null=True, blank=True
    )

    class Meta:
        verbose_name = _('product variant')
        verbose_name_plural = _('product variants')

    def __str__(self) -> str:
        return f'{self.product.name} ({self.attribute_values.count()})'


class ProductMedia(SortableModel):
    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    product = models.ForeignKey(
        Product,
        related_name="media",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    product_variant = models.ForeignKey(
        ProductVariant,
        related_name='media',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
    )
    image = VersatileImageField(
        upload_to="products", ppoi_field="ppoi", blank=True, null=True
    )
    ppoi = PPOIField()
    alt = models.CharField(max_length=128, blank=True)
    type = models.CharField(
        max_length=32,
        choices=ProductMediaTypes.CHOICES,
        default=ProductMediaTypes.IMAGE,
    )
    imagekit_url = models.URLField(max_length=500, blank=True)
    imagekit_fileId = models.CharField(max_length=200, blank=True)

    class Meta:
        ordering = ("sort_order", "pk")
        app_label = "product"
    
    @classmethod
    def create_and_upload(cls, product_id, image, domain_name, **kwargs):
        obj = cls(
            product_id=product_id,
            **kwargs
        )
        _id, url = upload_image(
            image.name, 
            f'/{domain_name}/product_images/', 
            image
        )
        obj.imagekit_fileId = _id
        obj.imagekit_url = url
        obj.save()
        
        return obj


    def get_ordering_queryset(self):
        return self.product.media.all()
    
    @transaction.atomic
    def delete(self, *args, **kwargs):
        super(SortableModel, self).delete(*args, **kwargs)

    @transaction.atomic
    def set_to_remove(self):
        self.to_remove = True
        self.save(update_fields=["to_remove"])
        if self.sort_order is not None:
            qs = self.get_ordering_queryset()
            qs.filter(sort_order__gt=self.sort_order).update(
                sort_order=F("sort_order") - 1
            )
class ProductRate(models.Model):
    customer = models.ForeignKey("account.Customer", models.CASCADE)
    product = models.ForeignKey(Product, models.CASCADE)
    rate = models.FloatField(validators=[MinValueValidator(1), MaxValueValidator(5)], default=1)
    comment = models.TextField(null=True, blank=True)
    updated_at = models.DateTimeField(_('updated_at'), auto_now=True, db_index=True)
    