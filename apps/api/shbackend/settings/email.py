"""Email delivery and the public links used in email templates."""
from .base import DEBUG, env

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

# Public links and image assets used in emails
PUBLIC_SITE_URL = env("PUBLIC_SITE_URL", default="http://localhost:3000")
EMAIL_ASSETS_BASE_URL = env("EMAIL_ASSETS_BASE_URL", default="")
SUPPORT_EMAIL = env("SUPPORT_EMAIL", default="support@example.com")
