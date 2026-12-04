import datetime
import json

from django.conf import settings
from django.db import connection
from django.http import Http404, HttpResponse, JsonResponse
from django.shortcuts import render
from django_tenants.middleware.main import TenantMainMiddleware
from graphql_jwt.exceptions import PermissionDenied
from graphql_jwt.utils import jwt_decode

from account.constants import UserType
from shbackend.token_revocation import access_token, is_access_token_revoked


class HealthCheckMiddleware:
    """
    Serve liveness (/healthz/) and readiness (/readyz/) probes before
    TenantMiddleware and SecurityMiddleware run.

    Container orchestrators (Kubernetes, Docker) probe containers over
    127.0.0.1 or a pod IP that is neither in ALLOWED_HOSTS nor mapped to
    a tenant Domain row. Intercepting probes here keeps them fast and
    host-independent.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        path = request.path
        if path in ("/healthz", "/healthz/"):
            return self._liveness()
        if path in ("/readyz", "/readyz/"):
            return self._readiness()
        return self.get_response(request)

    @staticmethod
    def _liveness():
        return HttpResponse(
            json.dumps({"status": "ok"}),
            content_type="application/json",
            status=200,
        )

    @staticmethod
    def _readiness():
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()
        except Exception:
            return HttpResponse(
                json.dumps({"status": "unavailable", "database": "error"}),
                content_type="application/json",
                status=503,
            )
        return HttpResponse(
            json.dumps({"status": "ready", "database": "ok"}),
            content_type="application/json",
            status=200,
        )


def _origin_allowed(request, origin: str) -> bool:
    if not origin or origin == "null":
        return False
    if origin == f"{request.scheme}://{request.get_host()}":
        return True
    return origin in settings.COOKIE_AUTH_TRUSTED_ORIGINS


class CookieAuthCSRFMiddleware:
    """
    Reject cookie-authenticated GraphQL mutations from unknown origins.

    HttpOnly cookies are ambient credentials, so every unsafe GraphQL request
    that carries one must present an allowed Origin. API clients that cannot
    send an Origin should authenticate with the Authorization header instead.

    The check does not look at Authorization: a cross-site request can add that
    header to dodge a naive "header present" exemption, and cookies would still
    ride along.
    """

    SAFE_METHODS = {"GET", "HEAD", "OPTIONS", "TRACE"}

    def __init__(self, get_response):
        self.get_response = get_response
        self.cookie_names = {
            settings.GRAPHQL_JWT["JWT_COOKIE_NAME"],
            settings.GRAPHQL_JWT["JWT_REFRESH_TOKEN_COOKIE_NAME"],
        }

    def __call__(self, request):
        if (
            request.method not in self.SAFE_METHODS
            and request.path.startswith("/graphql/")
            and any(name in request.COOKIES for name in self.cookie_names)
            and not _origin_allowed(request, request.headers.get("Origin", ""))
        ):
            return JsonResponse(
                {"detail": "CSRF verification failed: origin is not allowed."},
                status=403,
            )
        return self.get_response(request)


class TenantMiddleware(TenantMainMiddleware):
    """
    Field is_active can be used to temporarily disable a tenant and
    block access to their site. Overriding get_tenant allows us to reject
    inactive tenants before routing the request.
    """

    def get_tenant(self, domain_model, hostname):
        tenant = super().get_tenant(domain_model, hostname)
        if not tenant.is_active:
            raise self.TENANT_NOT_FOUND_EXCEPTION("Tenant is inactive")
        return tenant

    def process_request(self, request):
        try:
            return super().process_request(request)
        except Http404:
            # Unknown or inactive hostname. Django-tenants raises Http404; a
            # branded page is friendlier and also replaces the DEBUG page.
            return render(request, "errors/store_not_found.html", status=404)


class AuthCheckIat:
    """
    Graphene middleware that invalidates older JWTs for merchant (CLIENT)
    accounts once a newer token has been issued (User.last_jwt_iat > token origIat).

    Runs at most once per HTTP request (cached on context) rather than once
    per GraphQL field resolver.
    """

    def resolve(self, next, root, info, **args):
        context = info.context
        if not getattr(context, "_jwt_iat_checked", False):
            context._jwt_iat_checked = True
            self._verify_token_iat(context)
        return next(root, info, **args)

    @staticmethod
    def _verify_token_iat(context):
        token = access_token(context)
        if not token:
            return
        if is_access_token_revoked(context):
            raise PermissionDenied("Use the new token")

        user = getattr(context, "user", None)
        if not user or not user.is_authenticated:
            return

        if user.user_type != UserType.CLIENT or user.last_jwt_iat is None:
            return

        try:
            jwt_decoded = jwt_decode(token)
            orig_iat = jwt_decoded.get("origIat")
        except Exception:
            return

        if orig_iat is None:
            return

        iat = datetime.datetime.fromtimestamp(orig_iat, tz=datetime.timezone.utc)
        if user.last_jwt_iat > iat:
            raise PermissionDenied("Use the new token")
