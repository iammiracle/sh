"""
Payment schema
"""
from .types import PaymentType, PayoutType
from .query import PaymentQuery, PayoutQuery
from .mutation import PayoutMutation, PaymentMutation

payment_types = [PaymentType]
payout_types = [PayoutType]