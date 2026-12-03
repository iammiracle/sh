"""GraphQL document validation rule tests (depth, field, introspection)."""
from django.test import SimpleTestCase, override_settings
from graphql import parse, validate

from shbackend.graphql import (
    DepthLimitRule,
    FieldLimitRule,
    NoIntrospectionRule,
    validation_rules,
)
from shbackend.schema import schema


class GraphQLValidationTests(SimpleTestCase):
    def test_depth_limit_rejects_deep_documents(self):
        document = parse("{ myUserInfo { customer { addressSet { city } } } }")
        shallow = type(
            "ShallowDepthLimitRule", (DepthLimitRule,), {"max_depth": 2}
        )
        errors = validate(
            schema.graphql_schema,
            document,
            [shallow],
        )
        self.assertTrue(errors)
        self.assertIn("too deep", errors[0].message)

    def test_field_limit_rejects_wide_documents(self):
        document = parse("{ myUserInfo { email firstName lastName } }")
        limited = type("TwoFieldLimitRule", (FieldLimitRule,), {"max_fields": 2})
        errors = validate(schema.graphql_schema, document, [limited])
        self.assertTrue(errors)
        self.assertIn("too many fields", errors[0].message.lower())

    def test_depth_limit_follows_named_fragments(self):
        document = parse(
            """
            query { ...A }
            fragment A on Query { myUserInfo { ...B } }
            fragment B on UserType { customer { ...C } }
            fragment C on CustomerType { addressSet { city } }
            """
        )
        shallow = type(
            "ShallowDepthLimitRule", (DepthLimitRule,), {"max_depth": 2}
        )
        errors = validate(schema.graphql_schema, document, [shallow])
        self.assertTrue(errors)
        self.assertIn("too deep", errors[0].message)

    def test_field_limit_counts_expanded_fragments(self):
        document = parse(
            """
            query {
              a: myUserInfo { ...U }
              b: myUserInfo { ...U }
            }
            fragment U on UserType { email firstName }
            """
        )
        limited = type("FourFieldLimitRule", (FieldLimitRule,), {"max_fields": 4})
        errors = validate(schema.graphql_schema, document, [limited])
        self.assertTrue(errors)
        self.assertIn("too many fields", errors[0].message.lower())

    def test_introspection_rule_rejects_schema_fields(self):
        document = parse("{ __schema { queryType { name } } }")
        errors = validate(
            schema.graphql_schema,
            document,
            [NoIntrospectionRule],
        )
        self.assertTrue(errors)
        self.assertIn("introspection", errors[0].message.lower())

    def test_production_rules_disable_introspection(self):
        # The test runner forces DEBUG=False, matching production.
        self.assertIn(NoIntrospectionRule, validation_rules())
        with override_settings(DEBUG=True):
            self.assertNotIn(NoIntrospectionRule, validation_rules())
