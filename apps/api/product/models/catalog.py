"""
Catalog models: tags, categories and price lists.
"""
import uuid as uuid_generator

from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _
from django_countries.fields import CountryField
from versatileimagefield.fields import VersatileImageField

from seo.models import SEO
from sh_config.enums import PriceListPermissions
from sh_config.models import ModelWithMetadata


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
