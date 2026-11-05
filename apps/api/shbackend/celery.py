"""
Celery config
"""
from __future__ import (
    absolute_import,
    unicode_literals,
)

import os

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'shbackend.settings')
from django.conf import settings
from tenant_schemas_celery.app import CeleryApp as TenantAwareCeleryApp

app = TenantAwareCeleryApp()
app.config_from_object('django.conf:settings')
app.autodiscover_tasks(lambda: settings.INSTALLED_APPS)

# app = Celery('shcustomer-backend')

# app.config_from_object('django.conf:settings', namespace='CELERY')

# app.autodiscover_tasks()
# app.conf.update(
#     BROKER_URL=os.environ.get('REDIS_URL'),
# )
