"""
Product media model.
"""
import uuid as uuid_generator

from django.db import models, transaction
from versatileimagefield.fields import PPOIField, VersatileImageField

from common.imagekit import upload_image
from product import ProductMediaTypes
from sh_config.models import SortableModel

from .attribute import ProductVariant
from .product import Product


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
        return super().delete(*args, **kwargs)
