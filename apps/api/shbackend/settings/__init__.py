"""
Django settings package for SellHustle API (shbackend).

Settings are split by concern. Every module is star-imported here so that
``DJANGO_SETTINGS_MODULE=shbackend.settings`` keeps exposing exactly the same
names as the former single settings module, including the security overrides
that only exist when ``DEBUG=False``.
"""
# Star imports are deliberate: settings such as SECURE_SSL_REDIRECT are defined
# conditionally inside base.py and must land in this module's namespace.
# ruff: noqa: F403
from .apps import *
from .auth import *
from .base import *
from .cache import *
from .celery import *
from .cors import *
from .database import *
from .email import *
from .integrations import *
from .observability import *
from .phone import *
from .tenants import *
