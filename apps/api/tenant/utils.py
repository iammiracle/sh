"""
Tenant utils
"""
from django_tenants.utils import get_public_schema_name
from django.db import connection


from tenant.models import Tenant


def get_public_domain() -> str:
    """
    Get public domain
    Returns: string

    """
    return (
        Tenant.objects.get(schema_name=get_public_schema_name())
        .get_primary_domain()
        .domain
    )


def in_public() -> bool:
    """
    Check if context is in public tenant
    Returns: True/False

    """
    return connection.schema_name == get_public_schema_name()
