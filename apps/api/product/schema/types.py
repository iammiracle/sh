"""
Product schema types
"""
import graphene

from django_countries.graphql.types import Country as CountryType
from graphene_django import DjangoObjectType
from order.models import OrderLine
# from common.types import PaginatedTypeMixin
from common.types import MeasurementType
from html import unescape
from product.models import (
    Tag,
    Category,
    Product,
    PriceList,
    CollectionProduct,
    Collection,
    ProductMedia,
    Attribute,
    AttributeValue,
    ProductAttributeLine,
    ProductVariant,
    ProductRate
)


class TagType(DjangoObjectType):
    class Meta:
        model = Tag


class CategoryType(DjangoObjectType):
    """
    Category type
    """

    class Meta:
        model = Category
        # exclude = ('id', )

    def resolve_image(self, info):
        if self.image:
            return self.image.url

    def resolve_description(self, info):
        return unescape(self.description)


class PriceListType(DjangoObjectType):
    """
    Price List type
    """

    default_country = graphene.Field(CountryType)

    class Meta:
        model = PriceList
        # exclude = ('id', )

class ProductRateType(DjangoObjectType):
    """
    Product Rate type
    """
    class Meta:
        model = ProductRate
        exclude = ('id', )

    
    
class ProductGraphqlType(DjangoObjectType):
    """
    Product type
    """
    qty_on_hand = graphene.Float()

    class Meta:
        model = Product
        exclude = ('search_vector',)
        
    average_rate = graphene.Float()
    ratings = graphene.List(ProductRateType)
    
    def resolve_ratings(self, info):
        return self.productrate_set.all()

    def resolve_qty_on_hand(self, info):
        # product_with_lines = OrderLine.objects.filter(product=self).exclude(order__status='draft')
        # qty_on_hand = self.stock - sum(line.quantity for line in product_with_lines)
        # return max(qty_on_hand,0)
        return self.qty_on_hand
    
    def resolve_average_rate(self, info):
        product_rates = self.productrate_set.all()
        product_rates_count = product_rates.count() or 1
        customer_rating = (
            sum([product_rate.rate for product_rate in product_rates]) / product_rates_count
        ) or 0
        return round(customer_rating,2)

    def resolve_description(self, info):
        return unescape(self.description)


class CollectionProductType(DjangoObjectType):
    """
    Collection Product type
    """

    class Meta:
        model = CollectionProduct
        # exclude = ('id', )


class ListCollectionProductType(graphene.ObjectType):
    list_collection_product = graphene.List(CollectionProductType)
    
class CollectionType(DjangoObjectType):
    """
    Collection type
    """

    class Meta:
        model = Collection
        # exclude = ('id', )

    def resolve_background_image(self, info):
        if self.background_image:
            return self.background_image.url

    def resolve_description(self, info):
        return unescape(self.description)


class ProductMediaGraphql(DjangoObjectType):
    """
    Product Media type
    """

    class Meta:
        model = ProductMedia
        # exclude = ('id', )

    def resolve_image(self, info):
        if self.image:
            return self.image.url


class AttributeType(DjangoObjectType):
    class Meta:
        model = Attribute


class AttributeValueType(DjangoObjectType):
    class Meta:
        model = AttributeValue


class ProductAttributeLineType(DjangoObjectType):
    class Meta:
        model = ProductAttributeLine


class ProductVariantType(DjangoObjectType):
    class Meta:
        model = ProductVariant


class ListCollectionProductType(graphene.ObjectType):
    list_collection_product = graphene.List(CollectionProductType)


# class PaginatedProductType(PaginatedTypeMixin):
#     objects = graphene.List(ProductGraphqlType)