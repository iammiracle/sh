"""
Product mutation
"""
import graphene
from django.db import IntegrityError
from graphql_jwt.decorators import login_required
from rest_framework import serializers

from account.decorators import merchant_required
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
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
)
from product.schema.inputs import (
    AttributeInput,
    AttributeValueInput,
    CategoryInput,
    CollectionInput,
    CollectionProductInput,
    ListCollectionProductInput,
    PriceListInput,
    ProductAttributeLineInput,
    ProductInput,
    ProductMediaInput,
    ProductRateInput,
    ProductVariantInput,
)
from product.schema.types import (
    AttributeType,
    AttributeValueType,
    CategoryType,
    CollectionProductType,
    CollectionType,
    PriceListType,
    ProductAttributeLineType,
    ProductGraphqlType,
    ProductMediaGraphql,
    ProductRateType,
    ProductVariantType,
)
from product.serializers import (
    AttributeSerializer,
    AttributeValueSerializer,
    CategorySerializer,
    CollectionProductSerializer,
    CollectionSerializer,
    ListCollectionProductSerializer,
    PriceListSerializer,
    ProductAttributeLineSerializer,
    ProductMediaSerializer,
    ProductRateSerializer,
    ProductSerializer,
    ProductVariantSerializer,
)

category_generator = MutationGenerator(
    serializer_class=CategorySerializer,
    input_class=CategoryInput,
    output_object='category',
    output_type=CategoryType,
    only_client=True,
    model_class=Category,
    pk_field='uuid'
)

CreateCategory = generate_create_mutation(
    'CreateCategory',
    category_generator,
)

UpdateCategory = generate_update_mutation(
    'UpdateCategory', category_generator
)

DeleteCategory = generate_delete_mutation('DeleteCategory', category_generator)


price_list_generator = MutationGenerator(
    serializer_class=PriceListSerializer,
    input_class=PriceListInput,
    output_object='price_list',
    output_type=PriceListType,
    only_client=True,
    model_class=PriceList,
    pk_field='uuid'
)

CreatePriceList = generate_create_mutation(
    'CreatePriceList',
    price_list_generator,
)

UpdatePriceList = generate_update_mutation(
    'UpdatePriceList', price_list_generator
)

DeletePriceList = generate_delete_mutation('DeletePriceList', price_list_generator)

product_rate = MutationGenerator(
    serializer_class=ProductRateSerializer,
    input_class=ProductRateInput,
    output_object='product_rate',
    output_type=ProductRateType,
    only_logged=True,
    only_client=False,
    model_class=ProductRate,
    pk_field='id'
)
CreateProductRate = generate_create_mutation(
    'CreateProductRate',
    product_rate,
)

product_generator = MutationGenerator(
    serializer_class=ProductSerializer,
    input_class=ProductInput,
    output_object='product',
    output_type=ProductGraphqlType,
    only_client=True,
    model_class=Product,
    pk_field='uuid'
)

CreateProduct = generate_create_mutation(
    'CreateProduct',
    product_generator,
)
UpdateProduct = generate_update_mutation(
    'UpdateProduct', product_generator
)
DeleteProduct = generate_delete_mutation(
    'DeleteProduct', product_generator
)


list_collection_product_generator = MutationGenerator(
    serializer_class=ListCollectionProductSerializer,
    input_class=ListCollectionProductInput,
    output_object='list_collection_product',
    output_type=CollectionProductType,
    only_client=True,
    model_class=CollectionProduct,
    pk_field='uuid'
)

ListCreateCollectionProduct = generate_create_mutation(
    'ListCreateCollectionProduct',
    list_collection_product_generator,
)

collection_product_generator = MutationGenerator(
    serializer_class=CollectionProductSerializer,
    input_class=CollectionProductInput,
    output_object='collection_product',
    output_type=CollectionProductType,
    only_client=True,
    model_class=CollectionProduct,
    pk_field='uuid'
)

CreateCollectionProduct = generate_create_mutation(
    'CreateCollectionProduct',
    collection_product_generator,
)
UpdateCollectionProduct = generate_update_mutation(
    'UpdateCollectionProduct', collection_product_generator
)
DeleteCollectionProduct = generate_delete_mutation(
    'DeleteCollectionProduct', collection_product_generator
)


collection_generator = MutationGenerator(
    serializer_class=CollectionSerializer,
    input_class=CollectionInput,
    output_object='collection',
    output_type=CollectionType,
    only_client=True,
    model_class=Collection,
    pk_field='uuid'
)

CreateCollection = generate_create_mutation(
    'CreateCollection',
    collection_generator,
)
UpdateCollection = generate_update_mutation(
    'UpdateCollection', collection_generator
)
DeleteCollection = generate_delete_mutation(
    'DeleteCollection', collection_generator
)

product_media_generator = MutationGenerator(
    serializer_class=ProductMediaSerializer,
    input_class=ProductMediaInput,
    output_object='product_media',
    output_type=ProductMediaGraphql,
    only_client=True,
    model_class=ProductMedia,
    pk_field='uuid'
)

CreateProductMedia = generate_create_mutation(
    'CreateProductMedia',
    product_media_generator,
)
UpdateProductMedia = generate_update_mutation(
    'UpdateProductMedia', product_media_generator
)
DeleteProductMedia = generate_delete_mutation(
    'DeleteProductMedia', product_media_generator
)


attribute_generator = MutationGenerator(
    serializer_class=AttributeSerializer,
    input_class=AttributeInput,
    output_object='attribute',
    output_type=AttributeType,
    only_client=True,
    model_class=Attribute
)

CreateAttribute = generate_create_mutation(
    'CreateAttribute',
    attribute_generator,
)
UpdateAttribute = generate_update_mutation(
    'UpdateAttribute', attribute_generator
)
DeleteAttribute = generate_delete_mutation(
    'DeleteAttribute', attribute_generator
)

attribute_values_generator = MutationGenerator(
    serializer_class=AttributeValueSerializer,
    input_class=AttributeValueInput,
    output_object='attribute_value',
    output_type=AttributeValueType,
    only_client=True,
    model_class=AttributeValue
)

CreateAttributeValue = generate_create_mutation(
    'CreateAttributeValue',
    attribute_values_generator,
)
UpdateAttributeValue = generate_update_mutation(
    'UpdateAttributeValue', attribute_values_generator,
)
DeleteAttributeValue = generate_delete_mutation(
    'DeleteAttributeValue', attribute_values_generator
)

product_variant_generator = MutationGenerator(
    serializer_class=ProductVariantSerializer,
    input_class=ProductVariantInput,
    output_object='product_variant',
    output_type=ProductVariantType,
    only_client=True,
    model_class=ProductVariant
)

CreateProductVariant = generate_create_mutation(
    'CreateProductVariant',
    product_variant_generator,
)
UpdateProductVariant = generate_update_mutation(
    'UpdateProductVariant', product_variant_generator
)
DeleteProductVariant = generate_delete_mutation(
    'DeleteProductVariant', product_variant_generator
)

product_attribute_line_generator = MutationGenerator(
    serializer_class=ProductAttributeLineSerializer,
    input_class=ProductAttributeLineInput,
    output_object='product_attribute_line',
    output_type=ProductAttributeLineType,
    only_client=True,
    model_class=ProductAttributeLine
)

CreateProductAttributeLine = generate_create_mutation(
    'CreateProductAttributeLine',
    product_attribute_line_generator,
)
UpdateProductAttributeLine = generate_update_mutation(
    'UpdateProductAttributeLine',
    product_attribute_line_generator,
)
DeleteProductAttributeLine = generate_delete_mutation(
    'DeleteProductAttributeLine', product_attribute_line_generator
)

class ListCreateCollectionProductMutation(graphene.Mutation):
    class Arguments:
        collection_product_list = graphene.List(CollectionProductInput,required=True)

    list_collection_product = graphene.List(CollectionProductType)

    @classmethod
    @merchant_required
    @login_required
    def mutate(cls, root, info, **kwargs):
        collection_product_list = kwargs["collection_product_list"]
        collection_product_list_return = []
        for collection_product in collection_product_list:
            try:
                product_instance = Product.objects.get(uuid=collection_product.product)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError('Invalid product instance id') from e

            try:
                collection_instance = Collection.objects.get(uuid=collection_product.collection)
            except Collection.DoesNotExist as e:
                raise serializers.ValidationError('Invalid collection instance id') from e

            try:
                collection_product_instance = CollectionProduct.objects.create(
                    collection=collection_instance,
                    product=product_instance,
                )
                collection_product_list_return.append(collection_product_instance)
            except IntegrityError:
                # The pair already exists; the mutation is idempotent.
                continue

        return ListCreateCollectionProductMutation(collection_product_list_return)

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


