"""
ASGI config for shbackend project.

It exposes the ASGI callable as a module-level variable named ``application``.
`runserver` uses it too (daphne is in INSTALLED_APPS, ASGI_APPLICATION is set).

https://docs.djangoproject.com/en/stable/howto/deployment/asgi/
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'shbackend.settings')

application = get_asgi_application()

from django.conf import settings  # noqa: E402  (settings are ready after get_asgi_application)

if settings.DEBUG:
    # Forward Next.js internals (/_next/*: assets, page data, hot reload) to the dev servers.
    from shbackend.dev_proxy import NextDevProxy  # noqa: E402

    application = NextDevProxy(application)
