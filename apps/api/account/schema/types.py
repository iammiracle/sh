"""
Account types
"""
import graphene

from graphene_django import DjangoObjectType

from django_countries.graphql.types import Country as CountryType

from account.models import User, Address, Customer


class UserType(DjangoObjectType):
    """
    User type
    """

    # last_order = graphene.Field('order.schema.OrderType')
    # last_ten_orders = graphene.List('order.schema.OrderType')

    class Meta:
        model = User
        convert_choices_to_enum = False
        exclude = (
            'is_staff',
            'is_active',
            'is_superuser',
            'password',
            # 'id',
        )

    # def resolve_last_ten_orders(self, info):
    #     return self.orders.all().order_by('-created_at')[:10]
    #
    # def resolve_last_order(self, info):
    #     return self.orders.all().order_by('-created_at').first()


class AddressType(DjangoObjectType):
    country = graphene.Field(CountryType)

    class Meta:
        model = Address
        convert_choices_to_enum = False
        # exclude = ('id', )

    def resolve_country(self, info):
        return self.country


class CustomerType(DjangoObjectType):
    last_unfulfilled_order = graphene.Field('order.schema.OrderType')
    last_order = graphene.Field('order.schema.OrderType')
    last_ten_orders = graphene.List('order.schema.OrderType')

    class Meta:
        model = Customer
        convert_choices_to_enum = False
        # exclude = ('id', )

    def resolve_last_unfulfilled_order(self, info):
        return self.orders.all().filter(status='draft').order_by('-created_at').first()


    def resolve_last_order(self, info):
        return self.orders.all().order_by('-created_at').first()
    #
    def resolve_last_ten_orders(self, info):
        return self.orders.all().order_by('-created_at')[:10]
