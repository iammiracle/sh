"""
Product schema types with explicit field allowlists to prevent ORM graph
traversal into private_metadata, order_lines, stocknotification, or customer PII.
"""
from html import unescape

import graphene
from django_countries.graphql.types import Country as CountryType
from graphene_django import DjangoObjectType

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
    ProductRate,
    ProductVariant,
    Tag,
)


class TagType(DjangoObjectType):
    class Meta:
        model = Tag
        fields = ("id", "tag")


class CategoryType(DjangoObjectType):
    product_set = graphene.List(
        graphene.NonNull("product.schema.ProductGraphqlType"), required=True
    )

    class Meta:
        model = Category
        fields = (
            "id",
            "uuid",
            "name",
            "slug",
            "description",
            "parent",
            "children",
            "image_alt",
            "imagekit_url",
            "imagekit_fileId",
            "metadata",
            "seo_title",
            "seo_description",
        )

    def resolve_description(self, info):
        return unescape(self.description) if self.description else ""

    def resolve_product_set(self, info):
        return self.product_set.all()


class PriceListType(DjangoObjectType):
    default_country = graphene.Field(CountryType)

    class Meta:
        model = PriceList
        fields = ("id", "uuid", "name", "default_country")


class ProductRateType(DjangoObjectType):
    """Public product rating (excludes customer PII traversal)."""

    class Meta:
        model = ProductRate
        fields = ("rate", "comment", "updated_at")


class ProductMediaGraphql(DjangoObjectType):
    image = graphene.String()
    product = graphene.Field("product.schema.ProductGraphqlType")

    class Meta:
        model = ProductMedia
        fields = (
            "id",
            "uuid",
            "alt",
            "type",
            "imagekit_url",
            "imagekit_fileId",
            "sort_order",
        )

    def resolve_image(self, info):
        return self.image.url if self.image else None

    def resolve_product(self, info):
        return self.product


class AttributeType(DjangoObjectType):
    class Meta:
        model = Attribute
        fields = ("id", "name", "values")


class AttributeValueType(DjangoObjectType):
    class Meta:
        model = AttributeValue
        fields = ("id", "attribute", "value")


class ProductAttributeLineType(DjangoObjectType):
    class Meta:
        model = ProductAttributeLine
        fields = ("id", "product", "attribute_values")


class ProductVariantType(DjangoObjectType):
    class Meta:
        model = ProductVariant
        fields = (
            "id",
            "product",
            "extra_price",
            "attribute_line",
            "attribute_values",
            "media",
        )


class ProductGraphqlType(DjangoObjectType):
    """
    Catalog Product type with explicit allowlist: excludes private_metadata,
    order_lines, stocknotification, productrate, and search_vector.
    """

    qty_on_hand = graphene.Float()
    average_rate = graphene.Float()
    ratings = graphene.List(ProductRateType)
    image = graphene.String()
    collectionproduct = graphene.List(
        graphene.NonNull("product.schema.CollectionProductType"), required=True
    )
    productattributeline = graphene.Field(ProductAttributeLineType)

    class Meta:
        model = Product
        fields = (
            "id",
            "uuid",
            "name",
            "slug",
            "description",
            "price",
            "currency_code",
            "type",
            "unit",
            "stock",
            "sku",
            "category",
            "tags",
            "media",
            "image_alt",
            "charge_taxes",
            "rating",
            "seo_title",
            "seo_description",
            "metadata",
            "created_at",
            "updated_at",
            "search_document",
            "variants",
            "collections",
        )

    def resolve_ratings(self, info):
        return self.productrate_set.all()

    def resolve_qty_on_hand(self, info):
        return self.qty_on_hand

    def resolve_average_rate(self, info):
        product_rates = self.productrate_set.all()
        count = product_rates.count()
        if not count:
            return 0.0
        return round(sum(r.rate for r in product_rates) / count, 2)

    def resolve_description(self, info):
        return unescape(self.description) if self.description else ""

    def resolve_image(self, info):
        return self.image.url if self.image else None

    def resolve_collectionproduct(self, info):
        return self.collectionproduct.all()

    def resolve_productattributeline(self, info):
        return getattr(self, "productattributeline", None)


class CollectionProductType(DjangoObjectType):
    class Meta:
        model = CollectionProduct
        fields = ("id", "uuid", "collection", "product", "sort_order")


class ListCollectionProductType(graphene.ObjectType):
    list_collection_product = graphene.List(CollectionProductType)


class CollectionType(DjangoObjectType):
    collectionproduct = graphene.List(
        graphene.NonNull("product.schema.CollectionProductType"), required=True
    )

    class Meta:
        model = Collection
        fields = (
            "id",
            "uuid",
            "name",
            "slug",
            "description",
            "products",
            "background_image_alt",
            "bg_color",
            "imagekit_url",
            "imagekit_fileId",
            "metadata",
            "seo_title",
            "seo_description",
        )

    def resolve_description(self, info):
        return unescape(self.description) if self.description else ""

    def resolve_collectionproduct(self, info):
        return self.collectionproduct.all()
