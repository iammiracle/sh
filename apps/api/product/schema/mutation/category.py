"""
Category and price list mutations.
"""
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from product.models import Category, PriceList
from product.schema.inputs import CategoryInput, PriceListInput
from product.schema.types import CategoryType, PriceListType
from product.serializers import CategorySerializer, PriceListSerializer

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
