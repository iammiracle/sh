"""
Payment & Payout mutations with strict merchant authorization.
"""
import graphene

from account.decorators import is_store_merchant
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from payment.models import Payment, Payout
from payment.serializers import PaymentSerializer, PayoutSerializer

from .inputs import PaymentInput, PayoutInput
from .types import PaymentType, PayoutType

payment_create_generator = MutationGenerator(
    serializer_class=PaymentSerializer,
    input_class=PaymentInput,
    output_object="payment",
    output_type=PaymentType,
    model_class=Payment,
    pk_field="uuid",
)

payment_admin_generator = MutationGenerator(
    serializer_class=PaymentSerializer,
    input_class=PaymentInput,
    output_object="payment",
    output_type=PaymentType,
    model_class=Payment,
    pk_field="uuid",
    only_client=True,
)


def get_payment_serializer_kwargs(info, input):
    return {"data": input, "context": {"request": info.context}}


def merchant_only_validation(cls, info, obj):
    if not is_store_merchant(
        info.context.user, getattr(info.context, "tenant", None)
    ):
        raise PermissionError("Only store merchants can modify payment records")


CreatePayment = generate_create_mutation(
    "CreatePayment",
    payment_create_generator,
    override_functions={
        "get_serializer_kwargs": staticmethod(get_payment_serializer_kwargs)
    },
)

UpdatePayment = generate_update_mutation(
    "UpdatePayment",
    payment_admin_generator,
    classmethod(merchant_only_validation),
)

DeletePayment = generate_delete_mutation(
    "DeletePayment",
    payment_admin_generator,
    object_validation=classmethod(merchant_only_validation),
)


class PaymentMutation(graphene.ObjectType):
    create_payment = CreatePayment.Field()
    update_payment = UpdatePayment.Field()
    delete_payment = DeletePayment.Field()


payout_generator = MutationGenerator(
    serializer_class=PayoutSerializer,
    input_class=PayoutInput,
    output_object="payout",
    output_type=PayoutType,
    model_class=Payout,
    pk_field="uuid",
    only_client=True,
)

CreatePayout = generate_create_mutation(
    "CreatePayout",
    payout_generator,
    override_functions={
        "get_serializer_kwargs": staticmethod(get_payment_serializer_kwargs)
    },
)

UpdatePayout = generate_update_mutation(
    "UpdatePayout",
    payout_generator,
    classmethod(merchant_only_validation),
)

DeletePayout = generate_delete_mutation(
    "DeletePayout",
    payout_generator,
    object_validation=classmethod(merchant_only_validation),
)


class PayoutMutation(graphene.ObjectType):
    create_payout = CreatePayout.Field()
    update_payout = UpdatePayout.Field()
    delete_payout = DeletePayout.Field()
