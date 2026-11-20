"""
Store, Domain, and StoreMembership GraphQL types.

StoreType uses an explicit field allowlist so public storefront queries
(getStoreInfo) cannot traverse into owner PII, staff memberships, or
internal tenant metadata. Sensitive business tax IDs (tin_vat, cac_number)
are gated to store merchants.
"""
import graphene
from django_countries.graphql.types import Country as CountryType
from graphene_django import DjangoObjectType

from account.decorators import is_store_merchant
from tenant.models import Domain, Store, StoreMembership


class DomainType(DjangoObjectType):
    url = graphene.String()

    class Meta:
        model = Domain
        fields = ("id", "domain", "is_primary")

    def resolve_url(self, info):
        return self.url


class StoreMembershipType(DjangoObjectType):
    class Meta:
        model = StoreMembership
        fields = ("id", "store", "user", "role", "created_at")


class StoreType(DjangoObjectType):
    country = graphene.Field(CountryType)
    timezone = graphene.String()
    domains = graphene.List(DomainType)
    tin_vat = graphene.String()
    cac_number = graphene.String()

    class Meta:
        model = Store
        convert_choices_to_enum = False
        fields = (
            "id",
            "uuid",
            "name",
            "business_email",
            "phone_number",
            "address",
            "country",
            "city",
            "state",
            "street",
            "postal_zip_code",
            "imagekit_logo_url",
            "imagekit_favicon_url",
            "homepage_banner_imagekit_url",
            "brand_color",
            "homepage_texts",
            "opening_hour",
            "closing_hour",
            "twitter_url",
            "linkedin_url",
            "facebook_url",
            "instagram_url",
            "whatsapp_url",
            "tiktok_url",
            "youtube_url",
            "date_format",
            "timezone",
            "store_currency",
            "unit_system",
            "default_weight_unit",
        )

    def resolve_country(self, info):
        return self.country

    def resolve_domains(self, info):
        return self.domains.all()

    def resolve_tin_vat(self, info):
        if is_store_merchant(info.context.user, self):
            return self.tin_vat
        return None

    def resolve_cac_number(self, info):
        if is_store_merchant(info.context.user, self):
            return self.cac_number
        return None
