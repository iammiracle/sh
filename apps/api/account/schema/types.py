"""
Account and Customer GraphQL types with explicit field allowlists.
"""
import graphene
from django_countries.graphql.types import Country as CountryType
from graphene_django import DjangoObjectType

from account.models import User
from customer.models import Address, Customer


class UserType(DjangoObjectType):
    """
    Global User type with explicit allowlist: excludes password, nin, notes,
    last_jwt_iat, refresh_tokens, and cross-tenant reverse relations.
    """

    stores = graphene.List("tenant.schema.StoreType")
    customer = graphene.Field("account.schema.CustomerType")
    address_set = graphene.List(
        graphene.NonNull("account.schema.AddressType"), required=True
    )
    orders = graphene.List(
        graphene.NonNull("order.schema.OrderType"), required=True
    )

    class Meta:
        model = User
        convert_choices_to_enum = False
        fields = (
            "id",
            "uuid",
            "email",
            "first_name",
            "last_name",
            "phone_number",
            "phone_verified",
            "email_verified",
            "date_joined",
            "last_login",
            "timezone",
            "date_format",
            "language",
            "user_type",
        )

    def resolve_customer(self, info):
        # Store-scoped reverse OneToOne; None for a user with no Customer row
        # in the active tenant.
        return getattr(self, "customer", None)

    def resolve_address_set(self, info):
        return self.address_set.all()

    def resolve_orders(self, info):
        return self.orders.all()

    def resolve_stores(self, info):
        from django.db.models import Q
        from django_tenants.utils import get_public_schema_name, schema_context

        from tenant.models import Store

        request_user = getattr(info.context, "user", None)
        if request_user != self and not getattr(
            request_user, "is_superuser", False
        ):
            return []

        with schema_context(get_public_schema_name()):
            return list(
                Store.objects.filter(Q(owner=self) | Q(memberships__user=self))
                .exclude(schema_name=get_public_schema_name())
                .distinct()
            )


class AddressType(DjangoObjectType):
    country = graphene.Field(CountryType)
    user = graphene.Field("account.schema.UserType")

    class Meta:
        model = Address
        convert_choices_to_enum = False
        fields = (
            "id",
            "uuid",
            "street_address",
            "city",
            "postal_code",
            "country",
            "country_area",
            "phone",
            "state",
            "address_type",
            "address_line",
        )

    def resolve_country(self, info):
        return self.country

    def resolve_user(self, info):
        return self.user


class CustomerType(DjangoObjectType):
    last_unfulfilled_order = graphene.Field("order.schema.OrderType")
    last_order = graphene.Field("order.schema.OrderType")
    last_ten_orders = graphene.List("order.schema.OrderType")
    address_set = graphene.List(
        graphene.NonNull("account.schema.AddressType"), required=True
    )

    class Meta:
        model = Customer
        convert_choices_to_enum = False
        fields = (
            "id",
            "uuid",
            "email",
            "first_name",
            "last_name",
            "phone_number",
            "notes",
            "created_at",
        )

    def resolve_last_unfulfilled_order(self, info):
        return (
            self.orders.all()
            .filter(status="draft")
            .order_by("-created_at")
            .first()
        )

    def resolve_last_order(self, info):
        return self.orders.all().order_by("-created_at").first()

    def resolve_last_ten_orders(self, info):
        return self.orders.all().order_by("-created_at")[:10]

    def resolve_address_set(self, info):
        return self.address_set.all()
