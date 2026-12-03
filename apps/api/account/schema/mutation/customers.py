"""
Customer mutations, including superuser account administration.
"""
from typing import cast

import graphene
from django.shortcuts import get_object_or_404
from graphql_jwt.decorators import login_required, user_passes_test

from account.models import User
from account.schema.inputs import CustomerAccountInput, CustomerInput
from account.schema.types import CustomerType
from account.schema.types import UserType as UserGqlType
from account.serializers import CustomerSerializer, UpdateUserSerializer
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from common.mutation import BaseMutation
from common.types import CustomErrorType
from customer.models import Customer


class UpdateCustomerAccount(BaseMutation):
    class Arguments:
        uuid = graphene.UUID(required=True)
        input = CustomerAccountInput(required=True)

    customer = graphene.Field(UserGqlType)

    @classmethod
    @login_required
    @user_passes_test(lambda user: user.is_superuser)
    def mutate(cls, root, info, uuid, input):
        customer = get_object_or_404(User, uuid=uuid)
        serializer_kwargs = {
            'instance': customer,
            'data': input,
            'partial': True,
            'context': {'request': info.context},
        }
        serializer = UpdateUserSerializer(**serializer_kwargs)
        if serializer.is_valid():
            customer = cast(User, serializer.save())
            return cls(ok=True, customer=customer)
        errors = CustomErrorType.from_errors(serializer.errors)

        return cls(errors=errors)


class DeleteCustomerAccount(BaseMutation):
    class Arguments:
        uuid = graphene.UUID(required=True)

    @classmethod
    @login_required
    @user_passes_test(lambda user: user.is_superuser)
    def mutate(cls, root, info, uuid):
        customer = get_object_or_404(User, uuid=uuid)
        customer.delete()
        return cls(ok=True)


create_customer_generator = MutationGenerator(
    serializer_class=CustomerSerializer,
    input_class=CustomerInput,
    output_object='customer',
    output_type=CustomerType,
    model_class=Customer,
)
update_customer_generator = MutationGenerator(
    serializer_class=CustomerSerializer,
    input_class=CustomerInput,
    output_object='customer',
    output_type=CustomerType,
    model_class=Customer,
    only_client=True,
    pk_field='uuid',
)

CreateCustomer = generate_create_mutation(
    'CreateCustomer',
    create_customer_generator,
)
UpdateCustomer = generate_update_mutation(
    'UpdateCustomer',
    update_customer_generator,
)
DeleteCustomer = generate_delete_mutation(
    mutation_name='DeleteCustomer', mutation_generator=update_customer_generator
)
