"""Application registry, middleware, templates, and ASGI/WSGI entry points."""
from .base import BASE_DIR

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
