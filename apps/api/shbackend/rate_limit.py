"""
Small cache-backed rate limiter for GraphQL mutations.

Inspects the parsed GraphQL AST for both JSON and multipart/form-data requests
so comments, omitted/spoofed operationName, multipart encoding, and aliased
mutations cannot bypass rate limits. In a multi-process deployment use Redis;
the project already configures a Redis cache outside DEBUG.
"""
import json
from collections import Counter

from django.conf import settings
from django.core.cache import cache
from django.http import JsonResponse
from graphql import (
    FieldNode,
    FragmentDefinitionNode,
    FragmentSpreadNode,
    GraphQLSyntaxError,
    InlineFragmentNode,
    OperationDefinitionNode,
    OperationType,
    parse,
)

# Generic ceiling for any mutation from one address.
GENERIC_LIMIT = (120, 60)
# (requests, window seconds) keyed on root GraphQL mutation field names.
FIELD_LIMITS = {
    "tokenAuth": (20, 300),
    "createUser": (10, 3600),
    "requestResetPassword": (10, 3600),
    "resetPassword": (10, 3600),
    "emailConfirmation": (20, 3600),
    "resendPhoneVerification": (10, 3600),
    "createCustomer": (20, 300),
    "createOrder": (60, 60),
    "createPayment": (20, 300),
}
# Backwards-compatible operationName alias table (kept for reference/tests).
OPERATION_LIMITS = {
    "Login": FIELD_LIMITS["tokenAuth"],
    "Register": FIELD_LIMITS["createUser"],
    "CreateCustomer": FIELD_LIMITS["createCustomer"],
    "CreateOrder": FIELD_LIMITS["createOrder"],
    "CreatePayment": FIELD_LIMITS["createPayment"],
}


def client_ip(request) -> str:
    if settings.TRUST_X_FORWARDED_FOR:
        forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "")
        if forwarded:
            return forwarded.split(",", 1)[0].strip()
    return request.META.get("REMOTE_ADDR", "unknown")


def _hit(key: str, limit: int, window: int, cost: int = 1) -> bool:
    """Return False once the fixed-window allowance is used up."""
    cost = max(1, int(cost))
    if cache.add(key, cost, timeout=window):
        return cost <= limit
    try:
        count = cache.incr(key, delta=cost)
    except ValueError:
        # The key expired between add and incr; start a new window.
        cache.set(key, cost, timeout=window)
        return cost <= limit
    return count <= limit


def _extract_payload(request):
    content_type = request.content_type or ""
    if content_type.startswith("application/json"):
        raw = request.body or b"{}"
    elif content_type.startswith("multipart/form-data"):
        raw = request.POST.get("operations") or "{}"
    else:
        return None

    try:
        payload = json.loads(raw)
    except (ValueError, UnicodeDecodeError, TypeError):
        return None
    return payload if isinstance(payload, dict) else None


def _collect_root_fields(selection_set, fragments, visited=frozenset()):
    fields = []
    if selection_set is None:
        return fields
    for selection in selection_set.selections:
        if isinstance(selection, FieldNode):
            fields.append(selection.name.value)
        elif isinstance(selection, InlineFragmentNode):
            fields.extend(
                _collect_root_fields(
                    selection.selection_set, fragments, visited
                )
            )
        elif isinstance(selection, FragmentSpreadNode):
            name = selection.name.value
            if name not in visited and name in fragments:
                fields.extend(
                    _collect_root_fields(
                        fragments[name].selection_set,
                        fragments,
                        visited | {name},
                    )
                )
    return fields


def _extract_mutation_fields(query: str, operation_name: str = "") -> list[str]:
    if not isinstance(query, str) or not query.strip():
        return []
    try:
        document = parse(query)
    except GraphQLSyntaxError:
        return []

    fragments = {
        defn.name.value: defn
        for defn in document.definitions
        if isinstance(defn, FragmentDefinitionNode)
    }
    operations = [
        defn
        for defn in document.definitions
        if isinstance(defn, OperationDefinitionNode)
    ]
    if operation_name:
        matched = [
            op
            for op in operations
            if op.name is not None and op.name.value == operation_name
        ]
        if matched:
            operations = matched

    fields = []
    for op in operations:
        if op.operation == OperationType.MUTATION:
            fields.extend(_collect_root_fields(op.selection_set, fragments))
    return fields


class GraphQLRateLimitMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if (
            not settings.RATE_LIMIT_ENABLED
            or request.method != "POST"
            or not request.path.startswith("/graphql/")
        ):
            return self.get_response(request)

        payload = _extract_payload(request)
        if not payload:
            return self.get_response(request)

        query = payload.get("query") or ""
        operation_name = payload.get("operationName") or ""
        mutation_fields = _extract_mutation_fields(query, operation_name)
        if not mutation_fields:
            return self.get_response(request)

        ip = client_ip(request)
        if not _hit(
            f"rl:mutation:{ip}", *GENERIC_LIMIT, cost=len(mutation_fields)
        ):
            return JsonResponse(
                {"detail": "Too many requests. Try again shortly."},
                status=429,
                headers={"Retry-After": str(GENERIC_LIMIT[1])},
            )

        for field_name, count in Counter(mutation_fields).items():
            if field_name in FIELD_LIMITS:
                limit, window = FIELD_LIMITS[field_name]
                if not _hit(
                    f"rl:field:{field_name}:{ip}", limit, window, cost=count
                ):
                    return JsonResponse(
                        {"detail": "Too many attempts. Try again later."},
                        status=429,
                        headers={"Retry-After": str(window)},
                    )

        return self.get_response(request)
