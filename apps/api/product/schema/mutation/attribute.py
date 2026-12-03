"""
Attribute and variant mutations.
"""
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from product.models import (
    Attribute,
    AttributeValue,
    ProductAttributeLine,
    ProductVariant,
)
from product.schema.inputs import (
    AttributeInput,
    AttributeValueInput,
    ProductAttributeLineInput,
    ProductVariantInput,
)
from product.schema.types import (
    AttributeType,
    AttributeValueType,
    ProductAttributeLineType,
    ProductVariantType,
)
from product.serializers import (
    AttributeSerializer,
    AttributeValueSerializer,
    ProductAttributeLineSerializer,
    ProductVariantSerializer,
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
