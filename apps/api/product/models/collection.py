"""
Collection models.
"""
import datetime
import uuid as uuid_generator

import pytz
from django.db import models
from django.db.models import Q
from versatileimagefield.fields import VersatileImageField

from seo.models import SEO
from sh_config.models import ModelWithMetadata, SortableModel
from sh_config.translations import TranslationProxy

from .product import Product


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
