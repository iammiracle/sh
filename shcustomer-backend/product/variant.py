from cgitb import html
from dataclasses import field
from django.db import models
from sh_config.models import SortableModel, ModelWithMetadata

from django.contrib.postgres.indexes import GinIndex
from typing import TYPE_CHECKING, Union
from django.db.models import F, Q
from .models import Product, ProductType, Category
from . import AttributeType, AttributeInputType, AttributeInputType

if TYPE_CHECKING:
    from django.db.models import OrderBy


class AttributeQuerySet(models.QuerySet):
    def get_unassigned_product_type_attributes(self, product_type_pk: int):
        return self.product_type_attributes().exclude(
            Q(attributeproduct__product_type_id=product_type_pk)
            | Q(attributevariant__product_type_id=product_type_pk)
        )

    def get_assigned_product_type_attributes(self, product_type_pk: int):
        return self.product_type_attributes().filter(
            Q(attributeproduct__product_type_id=product_type_pk)
            | Q(attributevariant__product_type_id=product_type_pk)
        )

    def get_public_attributes(self):
        return self.filter(visible_in_storefront=True)

    def _get_sorted_m2m_field(self, m2m_field_name: str, asc: bool):
        sort_order_field = F(f"{m2m_field_name}__sort_order")
        id_field = F(f"{m2m_field_name}__id")
        if asc:
            sort_method = sort_order_field.asc(nulls_last=True)
            id_sort: Union["OrderBy", "F"] = id_field
        else:
            sort_method = sort_order_field.desc(nulls_first=True)
            id_sort = id_field.desc()

        return self.order_by(sort_method, id_sort)

    def product_attributes_sorted(self, asc=True):
        return self._get_sorted_m2m_field("attributeproduct", asc)

    def variant_attributes_sorted(self, asc=True):
        return self._get_sorted_m2m_field("attributevariant", asc)

    def product_type_attributes(self):
        return self.filter(type=AttributeType.PRODUCT_TYPE)


class Attribute(ModelWithMetadata):
    slug = models.SlugField(max_length=250, unique=True, allow_unicode=True)
    name = models.CharField(max_length=255)
    display_type = models.CharField(max_length=50, choices=AttributeInputType.CHOICES,
                                    default=AttributeInputType.DROPDOWN)
    product_ids = models.ManyToManyField(Product, blank=True, related_name="product_attributes",
                                         through="AttributeProduct", through_fields=("attribute", "product_ids"))
    number_related_products = models.PositiveIntegerField(
        editable=False,
        default=0,
        db_index=True,
        help_text="Number of products that use this attribute (not counting "
                  "products that have this attribute assigned to a variant)",
    )

    visible_in_storefront = models.BooleanField(default=True, blank=True)

    filterable_in_storefront = models.BooleanField(default=False, blank=True)
    filterable_in_dashboard = models.BooleanField(default=False, blank=True)

    objects = models.Manager.from_queryset(AttributeQuerySet)()

    class Meta(ModelWithMetadata.Meta):
        ordering = ("storefront_search_position", "slug")

    def __str__(self) -> str:
        return self.name

    def has_values(self) -> bool:
        return self.values.exists()


class AttributeValue(SortableModel):
    value = models.CharField(max_length=100, blank=True, default="")
    color = models.CharField(max_length=100, blank=True, default="")
    is_used_on_product = models.BooleanField(default=False)
    html_color = models.CharField(max_length=7, blank=True, default="")
    displace_type = models.CharField(max_length=50, choices=AttributeInputType.CHOICES,
                                     default=AttributeInputType.DROPDOWN)
    attribute = models.ForeignKey(Attribute, related_name="values", on_delete=models.CASCADE)

    class Meta:
        ordering = ("sort_order", "pk")
        unique_together = ("slug", "attribute")

    def __str__(self) -> str:
        return self.name

    @property
    def input_type(self):
        return self.attribute.input_type

    def get_ordering_queryset(self):
        return self.attribute.values.all()
