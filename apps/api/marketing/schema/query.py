"""
Marketing query
"""
import graphene
from ..models import EmailSubscribers , StockNotification
from .types import EmailSubscribersType , StockNotificationType
from account.decorators import client_required


class MarketingQuery(graphene.ObjectType):
    """
    Marketing queries
    """

    get_email_subscribers = graphene.List(EmailSubscribersType)
    all_stock_notification = graphene.List(StockNotificationType)
    

    def resolve_get_email_subscribers(self, info):
        return EmailSubscribers.objects.all()
    
    @client_required
    def resolve_all_stock_notification(self, info):
        return StockNotification.objects.all()
    

