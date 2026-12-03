"""Cache backend selection (Redis in production, local memory in DEBUG)."""
from .base import DEBUG, env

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
