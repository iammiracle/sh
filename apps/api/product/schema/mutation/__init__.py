"""
Product mutation
"""
import graphene

from .attribute import (
    CreateAttribute,
    CreateAttributeValue,
    CreateProductAttributeLine,
    CreateProductVariant,
    DeleteAttribute,
    DeleteAttributeValue,
    DeleteProductAttributeLine,
    DeleteProductVariant,
    UpdateAttribute,
    UpdateAttributeValue,
    UpdateProductAttributeLine,
    UpdateProductVariant,
    attribute_generator,
    attribute_values_generator,
    product_attribute_line_generator,
    product_variant_generator,
)
from .category import (
    CreateCategory,
    CreatePriceList,
    DeleteCategory,
    DeletePriceList,
    UpdateCategory,
    UpdatePriceList,
    category_generator,
    price_list_generator,
)
from .collection import (
    CreateCollection,
    DeleteCollection,
    UpdateCollection,
    collection_generator,
)
from .collection_product import (
    CreateCollectionProduct,
    DeleteCollectionProduct,
    ListCreateCollectionProduct,
    ListCreateCollectionProductMutation,
    UpdateCollectionProduct,
    collection_product_generator,
    list_collection_product_generator,
)
from .media import (
    CreateProductMedia,
    DeleteProductMedia,
    UpdateProductMedia,
    product_media_generator,
)
from .product import (
    CreateProduct,
    DeleteProduct,
    UpdateProduct,
    product_generator,
)
from .rate import CreateProductRate, product_rate


class ProductMutation(graphene.ObjectType):
    create_category = CreateCategory.Field()
    update_category = UpdateCategory.Field()
    delete_category = DeleteCategory.Field()
    create_price_list = CreatePriceList.Field()
    update_price_list = UpdatePriceList.Field()
    delete_price_list = DeletePriceList.Field()
    create_product = CreateProduct.Field()
    update_product = UpdateProduct.Field()
    delete_product = DeleteProduct.Field()
    create_collection_product = CreateCollectionProduct.Field()
    update_collection_product = UpdateCollectionProduct.Field()
    delete_collection_product = DeleteCollectionProduct.Field()
    create_collection = CreateCollection.Field()
    update_collection = UpdateCollection.Field()
    delete_collection = DeleteCollection.Field()
    create_product_media = CreateProductMedia.Field()
    update_product_media = UpdateProductMedia.Field()
    delete_product_media = DeleteProductMedia.Field()
    create_attribute = CreateAttribute.Field()
    update_attribute = UpdateAttribute.Field()
    delete_attribute = DeleteAttribute.Field()
    create_attribute_value = CreateAttributeValue.Field()
    update_attribute_value = UpdateAttributeValue.Field()
    delete_attribute_value = DeleteAttributeValue.Field()
    create_product_variant = CreateProductVariant.Field()
    update_product_variant = UpdateProductVariant.Field()
    delete_product_variant = DeleteProductVariant.Field()
    create_product_attribute_line = CreateProductAttributeLine.Field()
    update_product_attribute_line = UpdateProductAttributeLine.Field()
    delete_product_attribute_line = DeleteProductAttributeLine.Field()

    create_product_rate = CreateProductRate.Field()
    create_collection_product_list = ListCreateCollectionProductMutation.Field()


__all__ = [
    "CreateAttribute",
    "CreateAttributeValue",
    "CreateCategory",
    "CreateCollection",
    "CreateCollectionProduct",
    "CreatePriceList",
    "CreateProduct",
    "CreateProductAttributeLine",
    "CreateProductMedia",
    "CreateProductRate",
    "CreateProductVariant",
    "DeleteAttribute",
    "DeleteAttributeValue",
    "DeleteCategory",
    "DeleteCollection",
    "DeleteCollectionProduct",
    "DeletePriceList",
    "DeleteProduct",
    "DeleteProductAttributeLine",
    "DeleteProductMedia",
    "DeleteProductVariant",
    "ListCreateCollectionProduct",
    "ListCreateCollectionProductMutation",
    "ProductMutation",
    "UpdateAttribute",
    "UpdateAttributeValue",
    "UpdateCategory",
    "UpdateCollection",
    "UpdateCollectionProduct",
    "UpdatePriceList",
    "UpdateProduct",
    "UpdateProductAttributeLine",
    "UpdateProductMedia",
    "UpdateProductVariant",
    "attribute_generator",
    "attribute_values_generator",
    "category_generator",
    "collection_generator",
    "collection_product_generator",
    "list_collection_product_generator",
    "price_list_generator",
    "product_attribute_line_generator",
    "product_generator",
    "product_media_generator",
    "product_rate",
    "product_variant_generator",
]
