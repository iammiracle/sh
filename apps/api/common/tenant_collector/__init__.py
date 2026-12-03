"""
Tenant-aware deletion collector and helpers.
"""
from .collector import (
    TENANT_APPS,
    TenantCollector,
    get_candidate_relations_to_delete,
)
from .nested import NestedObjectsTenant, get_deleted_objects
from .queryset import delete_tenant_instance, tenant_delete_queryset

__all__ = [
    "TENANT_APPS",
    "NestedObjectsTenant",
    "TenantCollector",
    "delete_tenant_instance",
    "get_candidate_relations_to_delete",
    "get_deleted_objects",
    "tenant_delete_queryset",
]
