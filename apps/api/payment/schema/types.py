"""
Payment schema type
"""
import graphene

from graphene_django import DjangoObjectType

from payment.models import Payment, Payout


class PaymentType(DjangoObjectType):
    """
    Payment type
    """

    class Meta:
        model = Payment
        # exclude = ('id', )

class PayoutType(DjangoObjectType):
    class Meta:
        model = Payout
