import graphene

from graphene_django import DjangoObjectType
from shipping.models import Shipping


class ShippingType(DjangoObjectType):
    class Meta:
        model = Shipping
        exclude = ('id', )
