"""
Product admin
"""
from django.contrib import admin

from common.admin import HideInPublicMixin
from product.models import (
    Attribute,
    AttributeValue,
    Category,
    Collection,
    CollectionProduct,
    PriceList,
    Product,
    ProductAttributeLine,
    ProductMedia,
    ProductVariant,
)


@admin.register(Category)
class CategoryAdmin(HideInPublicMixin, admin.ModelAdmin):
    ...


@admin.register(PriceList)
class PriceListAdmin(HideInPublicMixin, admin.ModelAdmin):
    ...


class ProductMediaInline(admin.StackedInline):
    model = ProductMedia
    extra = 0


class CollectionProductInline(admin.StackedInline):
    model = CollectionProduct
    extra = 0


class ProductVariantInline(admin.StackedInline):
    model = ProductVariant


class ProductAttributeLineInline(admin.StackedInline):
    model = ProductAttributeLine
    extra = 0


@admin.register(Product)
class ProductAdmin(HideInPublicMixin, admin.ModelAdmin):
    inlines = [
        ProductVariantInline,
        ProductAttributeLineInline,
        ProductMediaInline,
        CollectionProductInline,
    ]


@admin.register(Collection)
class CollectionAdmin(HideInPublicMixin, admin.ModelAdmin):
    # filter_horizontal = ('products',)
    inlines = [CollectionProductInline]


class AttributeValueInline(admin.StackedInline):
    model = AttributeValue


@admin.register(Attribute)
class AttributeAdmin(HideInPublicMixin, admin.ModelAdmin):
    inlines = [AttributeValueInline]


admin.site.register(ProductMedia)
admin.site.register(ProductVariant)
