"""Phone verification providers (Twilio or local console)."""
from django.core.exceptions import ImproperlyConfigured

from .base import DEBUG, env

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
