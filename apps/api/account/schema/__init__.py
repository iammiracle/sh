"""
Account schema
"""
from .types import UserType, AddressType, CustomerType
from .query import AccountQuery
from .mutation import AccountMutation

account_types = [UserType, AddressType, AddressType, CustomerType]
