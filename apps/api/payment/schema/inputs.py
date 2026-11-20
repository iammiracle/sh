"""
Payment & Payout GraphQL inputs.

PaymentInput intentionally omits status, total, captured_amount, charged_amount,
app_fee, and merchant_fee so clients cannot forge payment outcomes or amounts.
"""
import graphene
from django.utils.translation import gettext_lazy as _

from sh_config.schema.inputs import ModelWithMetadataInput


class PaymentInput(ModelWithMetadataInput, graphene.InputObjectType):
    """Input for verifying a completed Flutterwave payment against an order."""

    order = graphene.UUID(required=True, description=_("Order UUID"))
    tx_ref = graphene.String(
        required=True, description=_("Unique transaction reference")
    )
    transaction_id = graphene.String(
        required=True,
        description=_("Flutterwave transaction ID for server-side verification"),
    )
    customer = graphene.UUID()
    narration = graphene.String()


class PayoutInput(graphene.InputObjectType):
    account_number = graphene.String()
    account_holder_name = graphene.String()
    account_bank_code = graphene.String()
    account_bank_name = graphene.String()
    account_currency = graphene.String()
    account_country = graphene.String()
