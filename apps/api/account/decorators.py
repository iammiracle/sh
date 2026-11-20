"""
Account authorization decorators and helpers.
"""
from django.db import connection
from django_tenants.utils import get_public_schema_name
from graphql_jwt.decorators import user_passes_test

from account.constants import UserType


def is_store_merchant(user, store=None) -> bool:
    """
    Return True if `user` has merchant/staff access to the active store
    (via StoreMembership or ownership), or is a superuser.
    """
    if not user or not user.is_authenticated:
        return False
    if user.is_superuser:
        return True
    active_store = store or getattr(connection, "tenant", None)
    if (
        active_store is not None
        and getattr(active_store, "schema_name", None) != get_public_schema_name()
        and hasattr(active_store, "has_member")
    ):
        return active_store.has_member(user)
    return user.user_type == UserType.CLIENT or user.store_memberships.exists()


merchant_required = user_passes_test(is_store_merchant)
client_required = merchant_required
customer_required = user_passes_test(lambda u: u.is_authenticated)
