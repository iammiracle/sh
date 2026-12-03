"""
Address mutations built from the shared mutation generators.
"""
from account.decorators import is_store_merchant
from account.schema.inputs import AddressInput
from account.schema.types import AddressType
from account.serializers import AddressSerializer
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from customer.models import Address

address_generator = MutationGenerator(
    serializer_class=AddressSerializer,
    model_class=Address,
    input_class=AddressInput,
    output_object='address',
    output_type=AddressType,
)


def get_address_serializer_kwargs(info, input):
    if info.context.user.is_authenticated:
        input['user'] = info.context.user.id
    return {'data': input, 'context': {'request': info.context}}


def object_validation(cls, info, obj):
    if (
        not is_store_merchant(info.context.user, getattr(info.context, "tenant", None))
        and obj.user != info.context.user
    ):
        raise Exception("This address does not belong to the user")


CreateAddress = generate_create_mutation(
    'CreateAddress',
    address_generator,
    override_functions={
        'get_serializer_kwargs': staticmethod(get_address_serializer_kwargs)
    },
)

address_generator_update = MutationGenerator(
    serializer_class=AddressSerializer,
    model_class=Address,
    input_class=AddressInput,
    output_object='address',
    output_type=AddressType,
    only_logged=True,
    pk_field='uuid',
)


UpdateAddress = generate_update_mutation(
    'UpdateAddress',
    address_generator_update,
    classmethod(object_validation),
)


DeleteAddress = generate_delete_mutation(
    mutation_name='DeleteAddress',
    mutation_generator=address_generator_update,
    object_validation=classmethod(object_validation),
)
