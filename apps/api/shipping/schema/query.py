import graphene
from django.shortcuts import get_object_or_404

from django.utils.translation import gettext_lazy as _
from graphene_django import DjangoListField
from graphql_jwt.decorators import login_required

from shipping.models import Shipping
from shipping.schema.types import ShippingType


class ShippingQuery(graphene.ObjectType):
    all_shipping = DjangoListField(ShippingType)

    @login_required
    def resolve_get_shipping_product(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        return get_object_or_404(Shipping, **kwargs)
