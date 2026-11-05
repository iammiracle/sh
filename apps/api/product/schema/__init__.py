"""
Product schema
"""
from common.types import (
    AreaUnitsEnum,
    DistanceUnitsEnum,
    VolumeUnitsEnum,
    WeightUnitsEnum,
)
from .types import (
    TagType,
    CategoryType,
    ProductGraphqlType,
    PriceListType,
    CollectionProductType,
    CollectionType,
    ProductMediaGraphql,
    AttributeType,
    AttributeValueType,
    ProductAttributeLineType,
    ProductVariantType,
)
from .query import ProductQuery
from .mutation import ProductMutation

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
