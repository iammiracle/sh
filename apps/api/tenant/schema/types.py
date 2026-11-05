"""
Tenant types
"""
import graphene
from graphene_django import DjangoObjectType
from django_countries.graphql.types import Country as CountryType

from tenant.models import Tenant, Domain, Store


class TenantType(DjangoObjectType):
    country = graphene.Field(CountryType)
    timezone = graphene.String()

    class Meta:
        model = Tenant
        convert_choices_to_enum = False

    def resolve_country(self, info):
        return self.country

    def resolve_logo(self, info):
        if self.logo:
            return self.logo.url

    def resolve_favicon(self, info):
        if self.favicon:
            return self.favicon.url


class DomainType(DjangoObjectType):
    url = graphene.String()

    class Meta:
        model = Domain

    def resolve_url(self, info):
        return self.url


class StoreType(DjangoObjectType):
    country = graphene.Field(CountryType)
    timezone = graphene.String()

    class Meta:
        model = Store

    def resolve_country(self, info):
        return self.country

    def resolve_logo(self, info):
        if self.logo:
            return self.logo.url

    def resolve_favicon(self, info):
        if self.favicon:
            return self.favicon.url


