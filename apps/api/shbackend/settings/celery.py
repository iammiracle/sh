"""Celery broker settings and the admin session cookie names."""
from .base import env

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
