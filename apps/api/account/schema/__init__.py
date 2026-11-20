"""
Account schema
"""
from .mutation import AccountMutation
from .query import AccountQuery
from .types import AddressType, CustomerType, UserType

__all__ = [
    "AccountMutation",
    "AccountQuery",
    "AddressType",
    "CustomerType",
    "UserType",
    "account_types",
]

account_types = [UserType, AddressType, CustomerType]
