"""
Product rate mutations.
"""
from common.data_classes import MutationGenerator
from common.generators import generate_create_mutation
from product.models import ProductRate
from product.schema.inputs import ProductRateInput
from product.schema.types import ProductRateType
from product.serializers import ProductRateSerializer

product_rate = MutationGenerator(
    serializer_class=ProductRateSerializer,
    input_class=ProductRateInput,
    output_object="product_rate",
    output_type=ProductRateType,
    only_logged=True,
    only_client=False,
    model_class=ProductRate,
    pk_field="id",
)
CreateProductRate = generate_create_mutation(
    "CreateProductRate",
    product_rate,
)
