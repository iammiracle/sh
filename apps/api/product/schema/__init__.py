"""
Product schema
"""
from common.types import (
    AreaUnitsEnum,
    DistanceUnitsEnum,
    VolumeUnitsEnum,
    WeightUnitsEnum,
)

from .mutation import ProductMutation
from .query import ProductQuery
from .types import (
    AttributeType,
    AttributeValueType,
    CategoryType,
    CollectionProductType,
    CollectionType,
    PriceListType,
    ProductAttributeLineType,
    ProductGraphqlType,
    ProductMediaGraphql,
    ProductVariantType,
    TagType,
)

__all__ = [
    "ProductMutation",
    "ProductQuery",
    "product_types",
]

product_types = [
    TagType,
    CategoryType,
    ProductGraphqlType,
    PriceListType,
    CollectionProductType,
    CollectionType,
    ProductMediaGraphql,
    DistanceUnitsEnum,
    AreaUnitsEnum,
    VolumeUnitsEnum,
    WeightUnitsEnum,
    AttributeType,
    AttributeValueType,
    ProductAttributeLineType,
    ProductVariantType,
]
