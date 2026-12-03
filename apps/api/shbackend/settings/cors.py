"""Cross-origin resource sharing for browser clients."""
from .base import env

# ------------------------------------------------------------------------------
# CORS
# ------------------------------------------------------------------------------
# Exact origins (e.g. the auth app) plus regexes for every store subdomain.
# Allow-all stays off: with credentials it would let any website act as the user.
CORS_ALLOW_ALL_ORIGINS = env.bool("CORS_ALLOW_ALL_ORIGINS", default=False)
CORS_ALLOWED_ORIGINS = env.list("CORS_ALLOWED_ORIGINS", default=[])
CORS_ALLOWED_ORIGIN_REGEXES = env.list("CORS_ALLOWED_ORIGIN_REGEXES", default=[])
CORS_ALLOW_CREDENTIALS = True
