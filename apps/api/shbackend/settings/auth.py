"""GraphQL execution and JWT authentication configuration."""
from datetime import timedelta

from .base import DEBUG, env

# ------------------------------------------------------------------------------
# GraphQL & JWT
# ------------------------------------------------------------------------------
GRAPHENE = {
    "SCHEMA": "shbackend.schema.schema",
    "ATOMIC_MUTATIONS": False,
    "CAMELCASE_ERRORS": True,
    "MIDDLEWARE": [
        "graphql_jwt.middleware.JSONWebTokenMiddleware",
        "shbackend.middleware.AuthCheckIat",
    ],
}

AUTHENTICATION_BACKENDS = [
    "graphql_jwt.backends.JSONWebTokenBackend",
    "django.contrib.auth.backends.ModelBackend",
]

GRAPHQL_JWT = {
    "JWT_VERIFY_EXPIRATION": True,
    "JWT_LONG_RUNNING_REFRESH_TOKEN": True,
    # Short-lived access token: the browser silently refreshes with the
    # HttpOnly refresh cookie, so a stolen access token has a small window.
    "JWT_EXPIRATION_DELTA": timedelta(
        minutes=env.int("JWT_ACCESS_MINUTES", default=15)
    ),
    "JWT_REFRESH_EXPIRATION_DELTA": timedelta(days=7),
    # Browser clients never receive tokens in JSON. The GraphQL view is
    # wrapped with graphql_jwt.decorators.jwt_cookie, which sets both cookies
    # HttpOnly. Host-only cookies are deliberate: cross-store SSO goes through
    # the single-use authCode handoff, not a shared parent-domain cookie.
    "JWT_HIDE_TOKEN_FIELDS": True,
    "JWT_COOKIE_NAME": "sh_access",
    "JWT_REFRESH_TOKEN_COOKIE_NAME": "sh_refresh",
    "JWT_COOKIE_SECURE": not DEBUG,
    "JWT_COOKIE_SAMESITE": "Lax",
    "JWT_COOKIE_PATH": "/graphql/",
    "JWT_COOKIE_DOMAIN": env("JWT_COOKIE_DOMAIN", default="") or None,
}
