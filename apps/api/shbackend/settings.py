"""
Django settings for SellHustle API (shbackend).

Configured for multi-tenancy via django-tenants (one PostgreSQL schema per store)
and Twelve-Factor environment-driven configuration via django-environ.
"""
from datetime import timedelta
from pathlib import Path

import dj_database_url
import environ
from django.core.exceptions import ImproperlyConfigured

BASE_DIR = Path(__file__).resolve().parent.parent

env = environ.Env(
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

# ------------------------------------------------------------------------------
# Application definition (django-tenants: SHARED_APPS vs TENANT_APPS)
# ------------------------------------------------------------------------------
DJANGO_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "django.contrib.postgres",
]

THIRD_PARTY_APPS = [
    # Must be first: makes `runserver` serve ASGI (django-nextjs 3 needs ASGI).
    "daphne",
    "django_tenants",
    "graphene_django",
    "rest_framework",
    "corsheaders",
    "graphql_playground",
    "graphql_jwt.refresh_token.apps.RefreshTokenConfig",
    "django_countries",
    "phonenumber_field",
    "versatileimagefield",
    "django_nextjs",
    "imagekitio",
]

PROJECT_SHARED_APPS = [
    "tenant",
    "account",
]

SHARED_APPS = THIRD_PARTY_APPS + PROJECT_SHARED_APPS + DJANGO_APPS

TENANT_APPS = (
    # Required by django-tenants for per-schema content types
    "django.contrib.contenttypes",
    # Store-scoped domain apps (global User & JWT live in SHARED_APPS only)
    "customer",
    "sh_config",
    "product",
    "payment",
    "shipping",
    "order",
    "nextview",
    "marketing",
)

INSTALLED_APPS = list(SHARED_APPS) + [
    app for app in TENANT_APPS if app not in SHARED_APPS
]

TENANT_MODEL = "tenant.Store"
TENANT_DOMAIN_MODEL = "tenant.Domain"
AUTH_USER_MODEL = "account.User"

# ------------------------------------------------------------------------------
# Middleware
# ------------------------------------------------------------------------------
MIDDLEWARE = [
    "shbackend.middleware.HealthCheckMiddleware",
    "shbackend.middleware.TenantMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.locale.LocaleMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "shbackend.middleware.CookieAuthCSRFMiddleware",
    "shbackend.rate_limit.GraphQLRateLimitMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "shbackend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
                "django.template.context_processors.i18n",
            ],
        },
    },
]

WSGI_APPLICATION = "shbackend.wsgi.application"
ASGI_APPLICATION = "shbackend.asgi.application"

# ------------------------------------------------------------------------------
# Database (PostgreSQL required by django-tenants)
# ------------------------------------------------------------------------------
DATABASES = {
    "default": dj_database_url.config(),
}
DATABASES["default"]["ENGINE"] = "django_tenants.postgresql_backend"
DATABASE_ROUTERS = ("django_tenants.routers.TenantSyncRouter",)

# ------------------------------------------------------------------------------
# Password validation
# ------------------------------------------------------------------------------
AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]

# ------------------------------------------------------------------------------
# Internationalization
# ------------------------------------------------------------------------------
LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

LOCALE_PATHS = [
    BASE_DIR / "locale",
]

# ------------------------------------------------------------------------------
# Static & media files (WhiteNoise serves collected static assets in production)
# ------------------------------------------------------------------------------
STATIC_ROOT = BASE_DIR / "staticfiles"
STATIC_URL = "/static/"
STATICFILES_DIRS = [
    BASE_DIR / "static",
]

STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# ------------------------------------------------------------------------------
# CORS
# ------------------------------------------------------------------------------
# Exact origins (e.g. the auth app) plus regexes for every store subdomain.
# Allow-all stays off: with credentials it would let any website act as the user.
CORS_ALLOW_ALL_ORIGINS = env.bool("CORS_ALLOW_ALL_ORIGINS", default=False)
CORS_ALLOWED_ORIGINS = env.list("CORS_ALLOWED_ORIGINS", default=[])
CORS_ALLOWED_ORIGIN_REGEXES = env.list("CORS_ALLOWED_ORIGIN_REGEXES", default=[])
CORS_ALLOW_CREDENTIALS = True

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

# ------------------------------------------------------------------------------
# Phone verification (Twilio / local console)
# ------------------------------------------------------------------------------
TWILIO_SERVICE_SID = env("TWILIO_SERVICE_SID", default="")
TWILIO_ACCOUNT_SID = env("TWILIO_ACCOUNT_SID", default="")
TWILIO_AUTH_TOKEN = env("TWILIO_AUTH_TOKEN", default="")

PHONE_VERIFICATION_BACKEND = env("PHONE_VERIFICATION_BACKEND", default="twilio")
PHONE_VERIFICATION_DEMO_CODE = env("PHONE_VERIFICATION_DEMO_CODE", default="123456")
if PHONE_VERIFICATION_BACKEND not in ("twilio", "console"):
    raise ImproperlyConfigured(
        "PHONE_VERIFICATION_BACKEND must be 'twilio' or 'console'"
    )
if PHONE_VERIFICATION_BACKEND == "console" and not DEBUG:
    raise ImproperlyConfigured(
        "PHONE_VERIFICATION_BACKEND='console' is only allowed when DEBUG=True"
    )

# ------------------------------------------------------------------------------
# Email
# ------------------------------------------------------------------------------
EMAIL_BACKEND = env(
    "EMAIL_BACKEND",
    default=(
        "django.core.mail.backends.console.EmailBackend"
        if DEBUG
        else "django.core.mail.backends.smtp.EmailBackend"
    ),
)
EMAIL_HOST = env("EMAIL_HOST", default="")
EMAIL_HOST_USER = env("EMAIL_HOST_USER", default="")
EMAIL_HOST_PASSWORD = env("EMAIL_HOST_PASSWORD", default="")
EMAIL_PORT = env.int("EMAIL_PORT", default=587)
EMAIL_USE_TLS = env.bool("EMAIL_USE_TLS", default=True)
FROM_EMAIL = env("FROM_EMAIL", default="noreply@sellhustle.local")

# ------------------------------------------------------------------------------
# Cache (Redis in production for shared cross-worker auth exchange codes;
# LocMemCache by default in local DEBUG mode)
# ------------------------------------------------------------------------------
REDIS_CACHE_URL = env("REDIS_CACHE_URL", default="")
if REDIS_CACHE_URL or not DEBUG:
    CACHES = {
        "default": {
            "BACKEND": "django.core.cache.backends.redis.RedisCache",
            "LOCATION": REDIS_CACHE_URL or env("CELERY_BROKER_URL"),
        }
    }
else:
    CACHES = {
        "default": {
            "BACKEND": "django.core.cache.backends.locmem.LocMemCache",
        }
    }

# ------------------------------------------------------------------------------
# Celery (read via namespace='CELERY' in shbackend/celery.py)
# ------------------------------------------------------------------------------
CELERY_BROKER_URL = env("CELERY_BROKER_URL")
CELERY_RESULT_BACKEND = CELERY_BROKER_URL
CELERY_ACCEPT_CONTENT = ["json"]
CELERY_TASK_SERIALIZER = "json"
CELERY_RESULT_SERIALIZER = "json"

# Admin session cookies
SESSION_COOKIE_PATH = "/admin"
SESSION_COOKIE_NAME = "backend-sessionid"

# ------------------------------------------------------------------------------
# Third-party integrations (ImageKit, Flutterwave)
# ------------------------------------------------------------------------------
IMAGEKIT_PRIVATE_KEY = env("IMAGEKIT_PRIVATE_KEY", default="")
IMAGEKIT_PUBLIC_KEY = env("IMAGEKIT_PUBLIC_KEY", default="")
IMAGEKIT_URL_ENDPOINT = env("IMAGEKIT_URL_ENDPOINT", default="")
IMAGEKIT_ID = env("IMAGEKIT_ID", default="")

FLW_SECRET_KEY = env("FLW_SECRET_KEY", default="")
FLW_WEBHOOK_SECRET_HASH = env("FLW_WEBHOOK_SECRET_HASH", default="")
FLW_API_BASE_URL = env(
    "FLW_API_BASE_URL", default="https://api.flutterwave.com/v3"
)

# Public links and image assets used in emails
PUBLIC_SITE_URL = env("PUBLIC_SITE_URL", default="http://localhost:3000")
EMAIL_ASSETS_BASE_URL = env("EMAIL_ASSETS_BASE_URL", default="")
SUPPORT_EMAIL = env("SUPPORT_EMAIL", default="support@example.com")

# ------------------------------------------------------------------------------
# Observability: stdout logging (Twelve-Factor XI) & optional Sentry
# ------------------------------------------------------------------------------
LOG_LEVEL = env("LOG_LEVEL", default="INFO")

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "formatters": {
        "standard": {
            "format": "%(asctime)s %(levelname)s [%(name)s] %(message)s",
        },
    },
    "handlers": {
        "console": {
            "class": "logging.StreamHandler",
            "formatter": "standard",
        },
    },
    "root": {
        "handlers": ["console"],
        "level": LOG_LEVEL,
    },
    "loggers": {
        "django": {
            "handlers": ["console"],
            "level": LOG_LEVEL,
            "propagate": False,
        },
    },
}

SENTRY_DSN = env("SENTRY_DSN", default="")
if SENTRY_DSN:
    import sentry_sdk
    from sentry_sdk.integrations.celery import CeleryIntegration
    from sentry_sdk.integrations.django import DjangoIntegration

    sentry_sdk.init(
        dsn=SENTRY_DSN,
        integrations=[DjangoIntegration(), CeleryIntegration()],
        traces_sample_rate=env.float("SENTRY_TRACES_SAMPLE_RATE", default=0.1),
        send_default_pii=False,
    )
