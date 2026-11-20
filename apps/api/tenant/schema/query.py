"""
Store GraphQL queries.
"""
import graphene
from django_tenants.utils import get_public_schema_name, schema_context
from graphql_jwt.decorators import login_required

from tenant.models import Store

from .types import StoreType


class StoreQuery(graphene.ObjectType):
    """Queries for the active store and the authenticated merchant's stores."""

    get_store_info = graphene.Field(StoreType)
    my_stores = graphene.List(StoreType)

    def resolve_get_store_info(self, info):
        store = getattr(info.context, "tenant", None)
        if store is None or store.schema_name == get_public_schema_name():
            return None
        return store

    @login_required
    def resolve_my_stores(self, info):
        user = info.context.user
        with schema_context(get_public_schema_name()):
            return list(
                Store.objects.filter(memberships__user=user)
                .exclude(schema_name=get_public_schema_name())
                .distinct()
            )
