from decimal import Decimal

"""
Order inputs
"""
import graphene

from django.utils.translation import gettext_lazy as _

from common.inputs import MeasurementInput
from order.constants import DiscountValueType, FulfillmentStatus

from sh_config.schema.inputs import ModelWithMetadataInput


class OrderLineInput(graphene.InputObjectType):
    order = graphene.UUID(description=_('This is required'))
    product = graphene.UUID(description=_('product id'))
    quantity = graphene.Int(description=_('This is required'))
    currency = graphene.String(description=_('Currency'))
    tax_rate = graphene.Decimal(default_value=Decimal("0"))
    unit_price = graphene.Decimal(description=_('This is required'))
    customer = graphene.String(description=_('Customer id'))


class OrderInput(graphene.InputObjectType):
    """
    Order input
    """

    status = graphene.String()
    language_code = graphene.String(description=_('This is required'))
    tracking_id = graphene.String(required=False)
    billing_address = graphene.UUID(description=_('Billing Address'))
    shipping_address = graphene.UUID(description=_('Shipping Address'))
    shipping = graphene.UUID(description=_('Shipping Option'))
    currency = graphene.String(description=_('This is required'))
    customer_note = graphene.String()
    weight = MeasurementInput()
    customer = graphene.UUID()
    order_lines = graphene.List( OrderLineInput,description=_('order_lines'), required=False)
