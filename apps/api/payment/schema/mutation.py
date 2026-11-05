"""
Payment mutations
"""
import graphene
from account.constants import UserType
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_update_mutation,
    generate_delete_mutation,
)

from payment.models import Payment, Payout
from payment.serializers import PaymentSerializer, PayoutSerializer

from .types import PaymentType, PayoutType
from .inputs import PaymentInput, PayoutInput

payment_generator = MutationGenerator(
    serializer_class=PaymentSerializer,
    input_class=PaymentInput,
    output_object='payment',
    output_type=PaymentType,
    model_class=Payment,
    pk_field='uuid'
)

def get_payment_serializer_kwargs(info, input):
    if info.context.user.is_authenticated:
        input['user'] = info.context.user.id
    return {'data': input, 'context': {'request': info.context}}


def payment_validation(cls, info, obj):
    if info.context.user.user_type != UserType.CLIENT and obj.user != info.context.user:
    # if obj.user != info.context.user:
        raise Exception('This payment not belongs to user')


CreatePayment = generate_create_mutation(
    'CreatePayment',
    payment_generator,
    override_functions={
        'get_serializer_kwargs': staticmethod(get_payment_serializer_kwargs)
    },
)

UpdatePayment = generate_update_mutation(
    'UpdatePayment', payment_generator, classmethod(payment_validation)
)

DeletePayment = generate_delete_mutation(
    'DeletePayment',
    payment_generator,
    object_validation=classmethod(payment_validation),
)

class PaymentMutation(graphene.ObjectType):
    create_payment = CreatePayment.Field()
    update_payment = UpdatePayment.Field()
    delete_payment = DeletePayment.Field()


payout_generator = MutationGenerator(
    serializer_class=PayoutSerializer,
    input_class=PayoutInput,
    output_object='payout',
    output_type=PayoutType,
    model_class=Payout,
    pk_field='uuid',
    only_client=True,
)

CreatePayout = generate_create_mutation(
    'CreatePayout',
    payout_generator,
    override_functions={
        'get_serializer_kwargs': staticmethod(get_payment_serializer_kwargs)
    },
)

UpdatePayout = generate_update_mutation(
    'UpdatePayout',
    payout_generator, classmethod(payment_validation)
)

DeletePayout = generate_delete_mutation(
    'DeletePayout',
    payout_generator,
    object_validation=classmethod(payment_validation),
)

class PayoutMutation(graphene.ObjectType):
    create_payout = CreatePayout.Field()
    update_payout = UpdatePayout.Field()
    delete_payout = DeletePayout.Field()
