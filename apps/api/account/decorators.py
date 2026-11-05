"""
Account decorators
"""
from graphql_jwt.decorators import user_passes_test

from account.constants import UserType

client_required = user_passes_test(lambda u: u.user_type == UserType.CLIENT)
customer_required = user_passes_test(lambda u: u.user_type == UserType.CUSTOMER)
