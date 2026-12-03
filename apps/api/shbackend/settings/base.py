"""
Base settings: environment loading, core security, and shared defaults.

Configured for multi-tenancy via django-tenants (one PostgreSQL schema per store)
and Twelve-Factor environment-driven configuration via django-environ.
"""
from pathlib import Path
from typing import Any

import environ
from django.core.exceptions import ImproperlyConfigured

BASE_DIR = Path(__file__).resolve().parent.parent.parent

# django-environ reads values lazily and types every accessor loosely, so the
# keyword-argument overloads do not survive static analysis. Treat settings as
# dynamic values and declare the concrete types where they matter.
env: Any = environ.Env(
    DEBUG=(bool, False),
    ALLOWED_HOSTS=(list, []),
)
environ.Env.read_env(BASE_DIR / ".env")

# ------------------------------------------------------------------------------
# Core security & host configuration
# ------------------------------------------------------------------------------
SECRET_KEY = env("SECRET_KEY")

DEBUG = env.bool("DEBUG")

ALLOWED_HOSTS = env.list("ALLOWED_HOSTS", default=[])

CSRF_TRUSTED_ORIGINS = env.list("CSRF_TRUSTED_ORIGINS", default=[])

# Trust X-Forwarded-Host for the request host (and so for tenant selection).
# Only enable when the API is reached through a trusted proxy that sets or
# overwrites the header (ingress, or the storefront server in development);
# otherwise clients could pick another store's schema by sending the header.
USE_X_FORWARDED_HOST = env.bool("USE_X_FORWARDED_HOST", default=False)

# Only trust X-Forwarded-For for rate-limit keys when a trusted proxy
# overwrites it; otherwise a client can spoof its address.
TRUST_X_FORWARDED_FOR = env.bool("TRUST_X_FORWARDED_FOR", default=False)
RATE_LIMIT_ENABLED = env.bool("RATE_LIMIT_ENABLED", default=True)

if not DEBUG:
    if SECRET_KEY == "change-me" or len(SECRET_KEY) < 32:
        raise ImproperlyConfigured(
            "SECRET_KEY must be a strong random value (>=32 chars) when DEBUG=False"
        )
    if "*" in ALLOWED_HOSTS:
        raise ImproperlyConfigured(
            "ALLOWED_HOSTS must not contain '*' when DEBUG=False"
        )
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    # On by default outside DEBUG. Behind a TLS-terminating proxy this is a
    # second layer: the proxy should redirect, and this catches direct HTTP.
    SECURE_SSL_REDIRECT = env.bool("SECURE_SSL_REDIRECT", default=True)
    SESSION_COOKIE_SECURE = env.bool("SESSION_COOKIE_SECURE", default=True)
    CSRF_COOKIE_SECURE = env.bool("CSRF_COOKIE_SECURE", default=True)
    SECURE_HSTS_SECONDS = env.int("SECURE_HSTS_SECONDS", default=31536000)
    SECURE_HSTS_INCLUDE_SUBDOMAINS = env.bool(
        "SECURE_HSTS_INCLUDE_SUBDOMAINS", default=True
    )
    SECURE_HSTS_PRELOAD = env.bool("SECURE_HSTS_PRELOAD", default=False)
    SECURE_CONTENT_TYPE_NOSNIFF = True

DEFAULT_MAX_DIGITS = env.int("DEFAULT_MAX_DIGITS", default=10)
DEFAULT_DECIMAL_PLACES = env.int("DEFAULT_DECIMAL_PLACES", default=2)
DEFAULT_CURRENCY_CODE_LENGTH = env.int("DEFAULT_CURRENCY_CODE_LENGTH", default=3)
