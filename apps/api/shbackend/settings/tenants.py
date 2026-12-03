"""Tenant URLs, the Next.js proxy, and the production origin checks."""
from django.core.exceptions import ImproperlyConfigured

from .base import CSRF_TRUSTED_ORIGINS, DEBUG, env
from .cors import CORS_ALLOW_ALL_ORIGINS, CORS_ALLOWED_ORIGINS

# ------------------------------------------------------------------------------
# Tenant URLs & Next.js proxy
# ------------------------------------------------------------------------------
PROTOCOL = env("PROTOCOL")
DOMAIN = env("DOMAIN")
DEFAULT_AUTH_URL = env("DEFAULT_AUTH_URL")

# Origins allowed to send cookie-authenticated GraphQL mutations. This is
# deliberately narrower than CORS: any store subdomain is a tenant-controlled
# origin, and the auth cookie is scoped to the API host.
COOKIE_AUTH_TRUSTED_ORIGINS = env.list(
    "COOKIE_AUTH_TRUSTED_ORIGINS", default=[]
) or [DEFAULT_AUTH_URL]

if not DEBUG:
    # A credentialed CORS policy must never be open, and every browser-facing
    # origin must use TLS. These checks fail fast instead of leaking cookies or
    # silently accepting an insecure production configuration.
    if CORS_ALLOW_ALL_ORIGINS:
        raise ImproperlyConfigured(
            "CORS_ALLOW_ALL_ORIGINS must be False when DEBUG=False"
        )
    if not DEFAULT_AUTH_URL.startswith("https://"):
        raise ImproperlyConfigured(
            "DEFAULT_AUTH_URL must use https when DEBUG=False"
        )
    insecure_origins = [
        origin
        for origin in (
            CORS_ALLOWED_ORIGINS
            + CSRF_TRUSTED_ORIGINS
            + COOKIE_AUTH_TRUSTED_ORIGINS
        )
        if not origin.startswith("https://")
    ]
    if insecure_origins:
        raise ImproperlyConfigured(
            "Browser-facing origins must use https when DEBUG=False: "
            + ", ".join(insecure_origins)
        )

NEXTJS_SETTINGS = {
    "nextjs_server_url": env("NEXTJS_URL"),
}

# Backoffice Next.js dev server; DEBUG-only hot-reload proxy target (shbackend/dev_proxy.py).
NEXTJS_BACKOFFICE_URL = env("NEXTJS_BACKOFFICE_URL", default="")
