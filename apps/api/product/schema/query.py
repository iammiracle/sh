"""
Product queries
"""
from decimal import Decimal

import graphene
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from graphene_django import DjangoListField
from graphql_jwt.decorators import login_required

from product.models import (
    Attribute,
    Category,
    Collection,
    CollectionProduct,
    PriceList,
    Product,
    ProductMedia,
    ProductRate,
)

from .types import (
    AttributeType,
    CategoryType,
    CollectionProductType,
    CollectionType,
    PriceListType,
    ProductGraphqlType,
    ProductMediaGraphql,
    ProductRateType,
    # PaginatedProductType,
)

# from common.paginator import common_pagination


class ProductQuery(graphene.ObjectType):
    all_categories = DjangoListField(CategoryType)
    get_category = graphene.Field(
        CategoryType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get category by id"),
    )
    all_price_list = DjangoListField(PriceListType)
    get_price_list = graphene.Field(
        PriceListType,
        id=graphene.ID(required=True),
        uuid=graphene.UUID(),
        description=_("Get price list by id"),
    )
    all_products = DjangoListField(ProductGraphqlType)
    get_product = graphene.Field(
        ProductGraphqlType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get product by id"),
    )
    filter_products = graphene.List(
        ProductGraphqlType,
        price=graphene.Float(),
        category=graphene.UUID(),
        description=_("filter products by category or price"),
    )
    all_collection_product = DjangoListField(CollectionProductType)
    get_collection_product = graphene.Field(
        CollectionProductType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get collection product by id"),
    )
    all_collection = DjangoListField(CollectionType)
    get_collection = graphene.Field(
        CollectionType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get collection by id"),
    )
    all_product_media = DjangoListField(ProductMediaGraphql)
    get_product_media = graphene.Field(
        ProductMediaGraphql,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get product media by id"),
    )
    all_attributes = DjangoListField(AttributeType)
    all_product_ratings = DjangoListField(ProductRateType)
    search_product = DjangoListField(
        ProductGraphqlType,
        name=graphene.String(required=True),
        per_page=graphene.Int(20),
        page=graphene.Int(1),
    )

    def resolve_search_product(self, info, name, page, per_page, **kwargs):
        products = Product.objects.filter(
            Q(name__icontains=name)
            | Q(name__istartswith=name)
            | Q(name__startswith=name)
            | Q(name__contains=name)
            | Q(name=name)
        ).order_by("-created_at")
        # return common_pagination(products,page=page,per_page=per_page)
        return products

    # @login_required
    def resolve_get_category(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(Category, **kwargs)

    # @login_required
    def resolve_get_price_list(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(PriceList, **kwargs)

    # @login_required
    def resolve_get_product(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(Product, **kwargs)

    # @login_required
    def resolve_get_collection_product(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(CollectionProduct, **kwargs)

    # @login_required
    def resolve_get_collection(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(Collection, **kwargs)

    # @login_required
    def resolve_get_product_media(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(ProductMedia, **kwargs)

    def resolve_filter_products(self, info, **kwargs):
        if len(kwargs) < 1:
            raise Exception("price or category are required.")
        price = kwargs.get("price", None)
        category = kwargs.get("category", None)
        # Prices are stored as Decimal; convert the float argument through str
        # so 25000.1 does not arrive as its binary expansion.
        price = Decimal(str(price)) if price is not None else None
        if price and category:
            return Product.objects.filter(price=price, category__uuid=category)
        elif price:
            return Product.objects.filter(price=price)
        else:
            return Product.objects.filter(category__uuid=category)

    @login_required
    def resolve_all_attributes(self, info):
        return Attribute.objects.all()

    @login_required
    def resolve_all_product_ratings(self, info):
        return ProductRate.objects.all()
