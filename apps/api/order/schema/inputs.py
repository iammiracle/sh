"""
Order inputs
"""
import graphene
from django.utils.translation import gettext_lazy as _

from common.inputs import MeasurementInput


class OrderLineInput(graphene.InputObjectType):
    order = graphene.UUID(description=_("This is required"))
    product = graphene.UUID(description=_("product id"))
    quantity = graphene.Int(description=_("This is required"))


class OrderInput(graphene.InputObjectType):
    """
    Order input
    """

    status = graphene.String()
    language_code = graphene.String(description=_("This is required"))
    tracking_id = graphene.String(required=False)
    billing_address = graphene.UUID(description=_("Billing Address"))
    shipping_address = graphene.UUID(description=_("Shipping Address"))
    shipping = graphene.UUID(description=_("Shipping Option"))
    customer_note = graphene.String()
    weight = MeasurementInput()
    customer = graphene.UUID()
    order_lines = graphene.List(
        OrderLineInput, description=_("order_lines"), required=False
    )
