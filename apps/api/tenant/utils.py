"""
Store / tenant utility helpers.
"""
from django.core.exceptions import ImproperlyConfigured
from django_tenants.utils import get_public_schema_name

from common.schema import current_schema
from tenant.models import Store


def get_public_domain() -> str:
    """Return the primary domain of the public platform store."""
    store = Store.objects.get(schema_name=get_public_schema_name())
    domain = store.get_primary_domain()
    if domain is None:
        raise ImproperlyConfigured(
            "The public store has no primary domain configured."
        )
    return domain.domain


def in_public() -> bool:
    """Return True if the active database connection is on the public schema."""
    return current_schema() == get_public_schema_name()
