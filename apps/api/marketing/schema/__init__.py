"""
Tenant schema
"""
from .types import EmailSubscribersType, StockNotificationType
from .query import MarketingQuery
from .mutation import MarketingMutation 

marketing_types = [EmailSubscribersType, StockNotificationType]
