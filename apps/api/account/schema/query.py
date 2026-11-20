"""
Account queries with default-deny authorization.
"""
import graphene
from django.conf.global_settings import LANGUAGES
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from django_countries import countries
from django_countries.graphql.types import Country as CountryType
from graphql_jwt.decorators import login_required

from account.decorators import (
    customer_required,
    is_store_merchant,
    merchant_required,
)
from account.models import User
from common.constants import Timezones
from common.types import OptionType
from common.utils import enum_to_option_type
from customer.models import Address, Customer

from .types import AddressType, CustomerType, UserType


class AccountQuery(graphene.ObjectType):
    my_user_info = graphene.Field(
        UserType, description=_("Get currently logged user information")
    )
    get_users = graphene.List(UserType, description=_("Get store customer users"))
    get_customers_accounts = graphene.List(
        UserType, description=_("Get store customer accounts")
    )
    get_customer_account = graphene.Field(
        UserType,
        id=graphene.ID(description=_("User id")),
        uuid=graphene.UUID(description=_("User uuid")),
        description=_("Get customer account by id or uuid"),
    )
    get_my_addresses = graphene.List(
        AddressType, description=_("Get my addresses")
    )
    get_address = graphene.Field(
        AddressType,
        id=graphene.ID(),
        uuid=graphene.UUID(description=_("Address uuid")),
        description=_("Get address by id or uuid"),
    )
    get_countries = graphene.List(CountryType)
    get_timezones = graphene.List(OptionType)
    get_languages = graphene.List(OptionType)
    get_customers = graphene.List(
        CustomerType, description=_("Get all store customers")
    )
    get_customer = graphene.Field(
        CustomerType,
        id=graphene.ID(description=_("Customer id")),
        uuid=graphene.UUID(description=_("Customer uuid")),
        description=_("Get customer by id or uuid"),
    )
    get_customer_by_email = graphene.Field(
        CustomerType,
        description=_("Get customer by email"),
        email=graphene.String(description=_("Customer Email")),
    )

    @login_required
    def resolve_my_user_info(self, info):
        return info.context.user

    @merchant_required
    @login_required
    def resolve_get_users(self, info):
        # Scope to Users linked to Customers in this store only (never dump all platform users)
        user_ids = Customer.objects.exclude(user_id__isnull=True).values_list(
            "user_id", flat=True
        )
        return User.objects.filter(id__in=user_ids, is_staff=False)

    @merchant_required
    @login_required
    def resolve_get_customers_accounts(self, info):
        user_ids = Customer.objects.exclude(user_id__isnull=True).values_list(
            "user_id", flat=True
        )
        return User.objects.filter(id__in=user_ids)

    @customer_required
    @login_required
    def resolve_get_my_addresses(self, info):
        return Address.objects.filter(user=info.context.user)

    def resolve_get_countries(self, info):
        return countries

    @merchant_required
    @login_required
    def resolve_get_customer_by_email(self, info, email):
        if not email:
            raise Exception("Customer Email is required")
        try:
            return Customer.objects.get(email=email)
        except Customer.DoesNotExist as e:
            raise Exception(
                "Customer with the email %s does not exist" % email
            ) from e

    @customer_required
    @login_required
    def resolve_get_address(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        address = get_object_or_404(Address, **kwargs)
        if address.user != info.context.user and not is_store_merchant(
            info.context.user, getattr(info.context, "tenant", None)
        ):
            raise PermissionError("This address does not belong to the user")
        return address

    def resolve_get_timezones(self, info):
        return enum_to_option_type(Timezones.choices)

    def resolve_get_languages(self, info):
        return enum_to_option_type(LANGUAGES)

    @merchant_required
    @login_required
    def resolve_get_customer_account(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        user_ids = Customer.objects.exclude(user_id__isnull=True).values_list(
            "user_id", flat=True
        )
        return get_object_or_404(User.objects.filter(id__in=user_ids), **kwargs)

    @merchant_required
    @login_required
    def resolve_get_customers(self, info):
        return Customer.objects.all()

    @merchant_required
    @login_required
    def resolve_get_customer(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        return get_object_or_404(Customer, **kwargs)
