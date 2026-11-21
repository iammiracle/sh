"""
Small cache-backed rate limiter for GraphQL mutations.

This is deliberately at the HTTP layer: it works before GraphQL parses a
document, needs no resolver changes, and protects the expensive paths (login,
registration, guest checkout and payment verification) as well as the generic
mutation surface. In a multi-process deployment use Redis; the project already
configures a Redis cache outside DEBUG.
"""
import json

from django.conf import settings
from django.core.cache import cache
from django.http import JsonResponse

# Generic ceiling for any mutation from one address.
GENERIC_LIMIT = (120, 60)
# (requests, window seconds) for operations that are expensive or brute-forceable.
OPERATION_LIMITS = {
    "Login": (20, 300),
    "Register": (10, 3600),
    "CreateCustomer": (20, 300),
    "CreateOrder": (60, 60),
    "CreatePayment": (20, 300),
}


def client_ip(request) -> str:
    if settings.TRUST_X_FORWARDED_FOR:
        forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "")
        if forwarded:
            return forwarded.split(",", 1)[0].strip()
    return request.META.get("REMOTE_ADDR", "unknown")


def _hit(key: str, limit: int, window: int) -> bool:
    """Return False once the fixed-window allowance is used up."""
    if cache.add(key, 1, timeout=window):
        return True
    try:
        count = cache.incr(key)
    except ValueError:
        # The key expired between add and incr; start a new window.
        cache.set(key, 1, timeout=window)
        return True
    return count <= limit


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

        # Do not read multipart bodies here: the upload handler owns that
        # stream. Only JSON GraphQL requests are inspected.
        if not request.content_type.startswith("application/json"):
            return self.get_response(request)
        try:
            payload = json.loads(request.body or b"{}")
        except (ValueError, UnicodeDecodeError):
            return self.get_response(request)

        query = payload.get("query") or ""
        if not query.lstrip().startswith("mutation"):
            return self.get_response(request)

        ip = client_ip(request)
        if not _hit(f"rl:mutation:{ip}", *GENERIC_LIMIT):
            return JsonResponse(
                {"detail": "Too many requests. Try again shortly."},
                status=429,
                headers={"Retry-After": str(GENERIC_LIMIT[1])},
            )

        operation = payload.get("operationName") or ""
        if operation in OPERATION_LIMITS:
            limit, window = OPERATION_LIMITS[operation]
            if not _hit(f"rl:operation:{operation}:{ip}", limit, window):
                return JsonResponse(
                    {"detail": "Too many attempts. Try again later."},
                    status=429,
                    headers={"Retry-After": str(window)},
                )

        return self.get_response(request)
