
from graphene_django import DjangoObjectType

from shipping.models import Shipping


class ShippingType(DjangoObjectType):
    class Meta:
        model = Shipping
        fields = (
            "uuid",
            "name",
            "show_estimated_delivery_days",
            "estimated_delivery_days_from",
            "estimated_delivery_days_to",
            "price",
            "description",
            "shipping_region",
            "shipping_type",
            "visible_on_checkout",
        )
