"""
Product mutations.
"""
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from product.models import Product
from product.schema.inputs import ProductInput
from product.schema.types import ProductGraphqlType
from product.serializers import ProductSerializer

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
