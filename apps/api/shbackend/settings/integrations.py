"""Third-party integrations: ImageKit assets and Flutterwave payments."""
from .base import env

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
