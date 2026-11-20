import graphene

from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from shipping.models import Shipping
from shipping.schema.inputs import ShippingInput
from shipping.schema.types import ShippingType
from shipping.serializer import ShippingSerializers

attribute_generator = MutationGenerator(
    serializer_class=ShippingSerializers,
    input_class=ShippingInput,
    output_object='shipping',
    output_type=ShippingType,
    only_client=True,
    model_class=Shipping
)

CreateShipping = generate_create_mutation(
    'CreateShipping',
    attribute_generator,
)
UpdateShipping = generate_update_mutation(
    'UpdateShipping', attribute_generator
)
DeleteShipping = generate_delete_mutation(
    'DeleteShipping', attribute_generator
)


class ShippingMutation(graphene.ObjectType):
    create_shipping = CreateShipping.Field()
    update_shipping = UpdateShipping.Field()
    delete_shipping = DeleteShipping.Field()
