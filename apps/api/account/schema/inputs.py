"""
Account inputs
"""
import graphene

from django.utils.translation import gettext_lazy as _


class AddressInput(graphene.InputObjectType):
    street_address = graphene.String()
    address_type = graphene.String()
    city = graphene.String()
    postal_code = graphene.String()
    country = graphene.String(description=_('Must be country code'))
    country_area = graphene.String()
    phone = graphene.String(description=_("e.g '+41524204242'"))
    state = graphene.String()
    customer = graphene.UUID()
    address_line = graphene.String()


class CustomerAccountInput(graphene.InputObjectType):
    email = graphene.String()
    first_name = graphene.String()
    last_name = graphene.String()
    phone_number = graphene.String()
    timezone = graphene.String()
    date_format = graphene.String()
    nin = graphene.String()
    language = graphene.String()
    notes = graphene.String()


class CustomerInput(graphene.InputObjectType):
    email = graphene.String()
    first_name = graphene.String()
    last_name = graphene.String()
    phone_number = graphene.String()
    notes = graphene.String()
