from decimal import Decimal

"""
Payment inputs
"""
import graphene

from django.utils.translation import gettext_lazy as _
from sh_config.schema.inputs import ModelWithMetadataInput


class PaymentInput(ModelWithMetadataInput, graphene.InputObjectType):
    """
    Payment input
    """

    total = graphene.Decimal(default_value=Decimal("0"))
    captured_amount = graphene.Decimal(default_value=Decimal("0"))
    currency = graphene.String(description=_('This is required'))
    charged_amount = graphene.Float()
    app_fee = graphene.Float()
    merchant_fee = graphene.Float()
    narration = graphene.String()
    order = graphene.UUID()
    tx_ref = graphene.String()
    status = graphene.String()
    customer = graphene.UUID()


class PayoutInput(graphene.InputObjectType):
    account_number = graphene.String()
    account_holder_name = graphene.String()
    account_bank_code = graphene.String()
    account_bank_name = graphene.String()
    account_currency = graphene.String()
    account_country = graphene.String()
