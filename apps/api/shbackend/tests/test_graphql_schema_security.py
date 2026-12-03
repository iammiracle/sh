"""GraphQL schema field allowlist regression tests."""
from django.test import SimpleTestCase

from shbackend.schema import schema


class GraphQLSchemaSecurityTests(SimpleTestCase):
    """
    Regression tests ensuring GraphQL types enforce explicit field allowlists
    and cannot leak PII, private metadata, or writable payment forgery fields.
    """

    def test_store_type_blocks_owner_and_membership_traversal(self):
        store_fields = set(schema.graphql_schema.type_map["StoreType"].fields.keys())
        for forbidden in ("owner", "memberships", "schemaName", "isActive"):
            self.assertNotIn(forbidden, store_fields)

    def test_shipping_type_blocks_order_reverse_relation(self):
        shipping_fields = set(
            schema.graphql_schema.type_map["ShippingType"].fields.keys()
        )
        self.assertNotIn("shipping", shipping_fields)
        self.assertNotIn("id", shipping_fields)

    def test_product_type_blocks_private_metadata_and_order_traversal(self):
        product_fields = set(
            schema.graphql_schema.type_map["ProductGraphqlType"].fields.keys()
        )
        for forbidden in (
            "privateMetadata",
            "orderLines",
            "stocknotificationSet",
            "productrateSet",
            "searchVector",
        ):
            self.assertNotIn(forbidden, product_fields)

    def test_product_rate_blocks_customer_pii(self):
        rate_fields = set(
            schema.graphql_schema.type_map["ProductRateType"].fields.keys()
        )
        self.assertNotIn("customer", rate_fields)

    def test_user_type_blocks_sensitive_fields(self):
        user_fields = set(schema.graphql_schema.type_map["UserType"].fields.keys())
        for forbidden in (
            "password",
            "nin",
            "notes",
            "lastJwtIat",
            "ownedStores",
            "storeMemberships",
            "refreshTokens",
        ):
            self.assertNotIn(forbidden, user_fields)

    def test_user_type_exposes_only_store_scoped_relations(self):
        # These are safe because every UserType entry point is self-scoped or
        # merchant-only; they are store-scoped reverse relations, not global.
        user_fields = set(schema.graphql_schema.type_map["UserType"].fields.keys())
        for allowed in ("customer", "addressSet", "orders"):
            self.assertIn(allowed, user_fields)

    def test_payment_input_rejects_client_forged_status_and_amounts(self):
        payment_input_fields = set(
            schema.graphql_schema.type_map["PaymentInput"].fields.keys()
        )
        for forbidden in (
            "status",
            "total",
            "capturedAmount",
            "chargedAmount",
            "appFee",
            "merchantFee",
        ):
            self.assertNotIn(forbidden, payment_input_fields)
        self.assertIn("transactionId", payment_input_fields)
        self.assertIn("txRef", payment_input_fields)
