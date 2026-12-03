"""Helpers for django-tenants' runtime connection state."""
from django.db import connection
from django_tenants.utils import get_public_schema_name


def current_schema() -> str:
    """Return the active schema.

    django-tenants adds `schema_name` to the connection at runtime, but the
    Django stubs do not know about it.
    """
    return str(getattr(connection, "schema_name", get_public_schema_name()))
