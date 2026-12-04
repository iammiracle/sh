"""
Product media mutations.
"""
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from product.models import ProductMedia
from product.schema.inputs import ProductMediaInput
from product.schema.types import ProductMediaGraphql
from product.serializers import ProductMediaSerializer

product_media_generator = MutationGenerator(
    serializer_class=ProductMediaSerializer,
    input_class=ProductMediaInput,
    output_object="product_media",
    output_type=ProductMediaGraphql,
    only_client=True,
    model_class=ProductMedia,
    pk_field="uuid",
)

CreateProductMedia = generate_create_mutation(
    "CreateProductMedia",
    product_media_generator,
)
UpdateProductMedia = generate_update_mutation(
    "UpdateProductMedia", product_media_generator
)
DeleteProductMedia = generate_delete_mutation(
    "DeleteProductMedia", product_media_generator
)
