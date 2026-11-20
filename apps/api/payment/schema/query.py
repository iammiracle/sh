"""
Payment & Payout queries with strict store-scoped authorization.
"""
import graphene
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from graphene_django import DjangoListField
from graphql_jwt.decorators import login_required

from account.decorators import (
    customer_required,
    is_store_merchant,
    merchant_required,
)
from payment.models import Payment, Payout

from .types import PaymentType, PayoutType


class PaymentQuery(graphene.ObjectType):
    my_payments = DjangoListField(PaymentType)
    get_payment = graphene.Field(
        PaymentType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get payment by id or uuid"),
    )
    all_payments = DjangoListField(PaymentType)

    @login_required
    def resolve_my_payments(self, info):
        return Payment.objects.filter(order__user=info.context.user)

    @customer_required
    @login_required
    def resolve_get_payment(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        payment = get_object_or_404(Payment, **kwargs)
        is_owner = payment.order and payment.order.user == info.context.user
        if not is_owner and not is_store_merchant(
            info.context.user, getattr(info.context, "tenant", None)
        ):
            raise PermissionError("This payment does not belong to the user")
        return payment

    @merchant_required
    @login_required
    def resolve_all_payments(self, info):
        return Payment.objects.all()


class PayoutQuery(graphene.ObjectType):
    get_payouts = DjangoListField(PayoutType)

    @merchant_required
    @login_required
    def resolve_get_payouts(self, info):
        return Payout.objects.all()
