"""
Account query
"""
import graphene
from django.conf.global_settings import LANGUAGES
from django.shortcuts import get_object_or_404

from django.utils.translation import gettext_lazy as _
from graphql_jwt.decorators import login_required

from django_countries.graphql.types import Country as CountryType
from django_countries import countries

from account.decorators import customer_required, client_required
from account.models import User, CustomerAccount, Address, Customer
from common.constants import Timezones

from common.types import OptionType
from common.utils import enum_to_option_type

from .types import UserType, AddressType, CustomerType


class AccountQuery(graphene.ObjectType):
    """
    Account query
    """

    my_user_info = graphene.Field(UserType, description=_('Get currently logged user information'))
    get_users = graphene.List(UserType, description=_('Get all users'))
    get_customers_accounts = graphene.List(
        UserType, description=_('Get all users')
    )
    get_customer_account = graphene.Field(
        UserType,
        id=graphene.ID(
            description=_('User id'),
        ),
        uuid=graphene.UUID(description=_('User uuid')),
        description=_('Get customer by id or uuid'),
    )
    get_my_addresses = graphene.List(
        AddressType, description=_('Get my addresses')
    )
    get_address = graphene.Field(
        AddressType,
        id=graphene.ID(),
        uuid=graphene.UUID(description=_('User uuid')),
        description=_('get address by id'),
    )
    get_countries = graphene.List(CountryType)
    get_timezones = graphene.List(OptionType)
    get_languages = graphene.List(OptionType)
    get_customers = graphene.List(CustomerType, description=_('Get all users'))
    get_customer = graphene.Field(
        CustomerType,
        id=graphene.ID(
            description=_('User id'),
        ),
        uuid=graphene.UUID(description=_('User uuid')),
        description=_('Get customer by id or uuid'),
    )
    get_customer_by_email = graphene.Field(
        CustomerType,
        description=_('Get customer by email'),
        email = graphene.String(
            description=_('User Email'),
        )
    )

    @login_required
    def resolve_my_user_info(self, info):
        return info.context.user

    def resolve_get_users(self, info):
        return User.objects.filter(is_staff=False)

    @client_required
    @login_required
    def resolve_get_customers_accounts(self, info):
        return CustomerAccount.objects.all()

    @customer_required
    @login_required
    def resolve_get_my_addresses(self, info):
        return info.context.user.address_set.all()

    def resolve_get_countries(self, info):
        return countries

    def resolve_get_customer_by_email(self, info, email):
        if not email:
            raise Exception('Customer Email is required')
        try:
            return Customer.objects.get(email=email)
        except Customer.DoesNotExist as e:
            raise Exception('Customer with the email %s does not exist' % email) from e

    @customer_required
    @login_required
    def resolve_get_address(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        return get_object_or_404(Address, **kwargs)

    def resolve_get_timezones(self, info):
        return enum_to_option_type(Timezones.choices)

    def resolve_get_languages(self, info):
        return enum_to_option_type(LANGUAGES)

    @client_required
    @login_required
    def resolve_get_customer_account(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        return get_object_or_404(User, **kwargs)

    @client_required
    @login_required
    def resolve_get_customers(self, info):
        return Customer.objects.all()

    @client_required
    @login_required
    def resolve_get_customer(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        return get_object_or_404(Customer, **kwargs)
