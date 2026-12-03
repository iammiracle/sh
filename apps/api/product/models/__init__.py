"""
Product models
"""
from sh_config.enums import (
    OrderPermissions,
    PriceListPermissions,
    ProductPermissions,
)

from .attribute import (
    Attribute,
    AttributeValue,
    ProductAttributeLine,
    ProductVariant,
)
from .catalog import Category, PriceList, Tag
from .collection import Collection, CollectionProduct, CollectionsQueryset
from .media import ProductMedia
from .product import Product, ProductsQueryset
from .rate import ProductRate

MEDIA_TYPE = ['video', 'image']

ALL_PRODUCTS_PERMISSIONS = [
    # List of permissions, where each of them allows viewing all products
    # (including unpublished).
    OrderPermissions.MANAGE_ORDERS,
    ProductPermissions.MANAGE_PRODUCTS,
    PriceListPermissions.MANAGE_PRICELIST,
]

__all__ = [
    "ALL_PRODUCTS_PERMISSIONS",
    "MEDIA_TYPE",
    "Attribute",
    "AttributeValue",
    "Category",
    "Collection",
    "CollectionProduct",
    "CollectionsQueryset",
    "PriceList",
    "Product",
    "ProductAttributeLine",
    "ProductMedia",
    "ProductRate",
    "ProductVariant",
    "ProductsQueryset",
    "Tag",
]
