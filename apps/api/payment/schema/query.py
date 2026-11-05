"""
Payment query
"""
import graphene
from django.shortcuts import get_object_or_404

from django.utils.translation import gettext_lazy as _
from graphene_django import DjangoListField
from graphql_jwt.decorators import login_required

from account.decorators import customer_required
from payment.models import Payment, Payout

from .types import PaymentType, PayoutType


class PaymentQuery(graphene.ObjectType):
    my_payments = DjangoListField(PaymentType)
    get_payment = graphene.Field(
        PaymentType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_('Get payment by id'),
    )
    all_payments = DjangoListField(PaymentType)

    @login_required
    def resolve_my_payments(self, info):
        return info.context.user.payment_set.all()

    @customer_required
    @login_required
    def resolve_get_payment(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        payment = get_object_or_404(Payment, **kwargs)
        return payment

    @login_required
    def resolve_all_payments(self, info):
        return Payment.objects.all()

class PayoutQuery(graphene.ObjectType):
    get_payouts = DjangoListField(PayoutType)

    @login_required
    def resolve_my_payouts(self, info):
        return info.context.user.payout_set.all()
