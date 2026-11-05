"""
Tenant query
"""
import graphene

from django_tenants.utils import get_public_schema_name
from graphql_jwt.decorators import login_required

from account.models import User
from tenant.models import Tenant, Store

from .types import TenantType, StoreType


class StoreQuery(graphene.ObjectType):
    """
    Tenant queries
    """

    # get_tenants = graphene.List(TenantType,domain=graphene.String())
    # get_my_tenants = graphene.List(TenantType)
    # get_domains_by_email = graphene.List(graphene.String, email=graphene.String(required=True))

    get_store_info = graphene.Field(StoreType)

    def resolve_get_store_info(self, info):
        return Store.objects.filter(tenant__schema_name=info.context.tenant).first()

    # TODO: Add auth validation
    # def resolve_get_tenants(self, info,domain):
    #     if domain:
    #         return Tenant.objects.exclude(schema_name=get_public_schema_name()).filter(schema_name=domain.split('.')[0].split('//')[1])
    #
    #     return Tenant.objects.exclude(schema_name=get_public_schema_name())
    #
    # @login_required
    # def resolve_get_my_tenants(self, info):
    #     return info.context.user.tenants.all()
    #
    # def resolve_get_domains_by_email(self, info, email: str):
    #     try:
    #         return User.objects.get(email=email).tenants.values_list('domains__domain', flat=True)
    #     except User.DoesNotExist:
    #         return None
