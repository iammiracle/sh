import graphene
from django.utils.translation import gettext_lazy as _


class ShippingInput(graphene.InputObjectType):
    name = graphene.String(description=_('This is required'))
    price = graphene.Float()
    description = graphene.String()
    visible_on_checkout = graphene.Boolean()
    show_estimated_delivery_days = graphene.Boolean()
    estimated_delivery_days_from = graphene.String()
    estimated_delivery_days_to = graphene.String()
    shipping_type = graphene.String()

