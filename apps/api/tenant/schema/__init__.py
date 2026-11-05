"""
Tenant schema
"""
from .types import TenantType, DomainType, StoreType
from .query import StoreQuery
from .mutation import StoreMutation # TenantMutation

tenant_types = [TenantType, DomainType, StoreType]
