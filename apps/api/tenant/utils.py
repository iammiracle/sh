"""
Store / tenant utility helpers.
"""
from django.db import connection
from django_tenants.utils import get_public_schema_name

from tenant.models import Store


def get_public_domain() -> str:
    """Return the primary domain of the public platform store."""
    return (
        Store.objects.get(schema_name=get_public_schema_name())
        .get_primary_domain()
        .domain
    )


def in_public() -> bool:
    """Return True if the active database connection is on the public schema."""
    return connection.schema_name == get_public_schema_name()
