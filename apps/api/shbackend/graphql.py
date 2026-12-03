"""
GraphQL view hardening: bounded query depth and no production introspection.

These are guard rails, not a full cost analyser. They stop the cheapest
denial-of-service tricks before a resolver runs; rate limiting sits in front of
the view as well.
"""
from django.conf import settings
from graphene_file_upload.django import FileUploadGraphQLView
from graphql import (
    FieldNode,
    FragmentSpreadNode,
    GraphQLError,
    InlineFragmentNode,
)
from graphql.validation import ValidationRule, specified_rules


class DepthLimitRule(ValidationRule):
    """Reject a document whose expanded field nesting exceeds the configured limit."""

    max_depth = 12

    def enter_operation_definition(self, node, *args):
        if node.selection_set is not None:
            self._walk(node.selection_set, depth=0, visited=frozenset())

    def _walk(self, selection_set, depth, visited):
        for selection in selection_set.selections:
            if isinstance(selection, FieldNode):
                next_depth = depth + 1
                if next_depth > self.max_depth:
                    self.report_error(
                        GraphQLError(
                            f"Query is too deep (maximum {self.max_depth} fields).",
                            [selection],
                        )
                    )
                    continue
                if selection.selection_set is not None:
                    self._walk(selection.selection_set, next_depth, visited)
            elif isinstance(selection, InlineFragmentNode):
                if selection.selection_set is not None:
                    self._walk(selection.selection_set, depth, visited)
            elif isinstance(selection, FragmentSpreadNode):
                name = selection.name.value
                if name in visited:
                    continue
                fragment = self.context.get_fragment(name)
                if fragment is not None and fragment.selection_set is not None:
                    self._walk(
                        fragment.selection_set, depth, visited | {name}
                    )


class FieldLimitRule(ValidationRule):
    """Reject documents whose expanded field count exceeds the configured limit."""

    max_fields = 300

    def __init__(self, context):
        super().__init__(context)
        self.fields = 0
        self._reported = False

    def enter_operation_definition(self, node, *args):
        if node.selection_set is not None and not self._reported:
            self._walk(node.selection_set, visited=frozenset())

    def _walk(self, selection_set, visited):
        for selection in selection_set.selections:
            if self._reported:
                return
            if isinstance(selection, FieldNode):
                self.fields += 1
                if self.fields > self.max_fields:
                    self._reported = True
                    self.report_error(
                        GraphQLError(
                            f"Query has too many fields (maximum {self.max_fields}).",
                            [selection],
                        )
                    )
                    return
                if selection.selection_set is not None:
                    self._walk(selection.selection_set, visited)
            elif isinstance(selection, InlineFragmentNode):
                if selection.selection_set is not None:
                    self._walk(selection.selection_set, visited)
            elif isinstance(selection, FragmentSpreadNode):
                name = selection.name.value
                if name in visited:
                    continue
                fragment = self.context.get_fragment(name)
                if fragment is not None and fragment.selection_set is not None:
                    self._walk(fragment.selection_set, visited | {name})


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
