"""
GraphQL view hardening: bounded query depth and no production introspection.

These are guard rails, not a full cost analyser. They stop the cheapest
denial-of-service tricks before a resolver runs; rate limiting sits in front of
the view as well.
"""
from django.conf import settings
from graphene_file_upload.django import FileUploadGraphQLView
from graphql import GraphQLError
from graphql.validation import ValidationRule, specified_rules


class DepthLimitRule(ValidationRule):
    """Reject a document whose field nesting exceeds the configured limit."""

    max_depth = 12

    def enter_field(self, node, *args):
        self.depth = getattr(self, "depth", 0) + 1
        if self.depth > self.max_depth:
            self.report_error(
                GraphQLError(
                    f"Query is too deep (maximum {self.max_depth} fields).",
                    [node],
                )
            )

    def leave_field(self, node, *args):
        self.depth = max(0, getattr(self, "depth", 1) - 1)


class FieldLimitRule(ValidationRule):
    """Reject documents with an unreasonable number of fields (aliases included)."""

    max_fields = 300

    def __init__(self, context):
        super().__init__(context)
        self.fields = 0

    def enter_field(self, node, *args):
        self.fields += 1
        if self.fields > self.max_fields:
            self.report_error(
                GraphQLError(
                    f"Query has too many fields (maximum {self.max_fields}).",
                    [node],
                )
            )


class NoIntrospectionRule(ValidationRule):
    """Disable schema introspection when the API is not in DEBUG mode."""

    def enter_field(self, node, *args):
        if node.name.value in {"__schema", "__type"}:
            self.report_error(
                GraphQLError("Schema introspection is disabled.", [node])
            )


def validation_rules():
    rules = [*specified_rules, DepthLimitRule, FieldLimitRule]
    if not settings.DEBUG:
        rules.append(NoIntrospectionRule)
    return rules


class StorefrontGraphQLView(FileUploadGraphQLView):
    """File-upload GraphQL view with the project's validation rules."""

    def __init__(self, **kwargs):
        kwargs.setdefault("validation_rules", validation_rules())
        super().__init__(**kwargs)
