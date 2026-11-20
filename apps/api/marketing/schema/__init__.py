"""
Tenant schema
"""
from .mutation import MarketingMutation
from .query import MarketingQuery
from .types import EmailSubscribersType, StockNotificationType

__all__ = [
    "EmailSubscribersType",
    "MarketingMutation",
    "MarketingQuery",
    "StockNotificationType",
    "marketing_types",
]

marketing_types = [EmailSubscribersType, StockNotificationType]
