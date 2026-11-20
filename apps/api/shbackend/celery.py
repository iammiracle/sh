"""
Celery configuration for SellHustle API (tenant-aware).
"""
import os

from tenant_schemas_celery.app import CeleryApp as TenantAwareCeleryApp

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "shbackend.settings")

app = TenantAwareCeleryApp("shbackend")
app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()
