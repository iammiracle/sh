"""
Marketing queries (merchant-only for subscriber lists and stock notifications).
"""
import graphene
from graphql_jwt.decorators import login_required

from account.decorators import merchant_required

from ..models import EmailSubscribers, StockNotification
from .types import EmailSubscribersType, StockNotificationType


class MarketingQuery(graphene.ObjectType):
    get_email_subscribers = graphene.List(EmailSubscribersType)
    all_stock_notification = graphene.List(StockNotificationType)

    @merchant_required
    @login_required
    def resolve_get_email_subscribers(self, info):
        return EmailSubscribers.objects.all()

    @merchant_required
    @login_required
    def resolve_all_stock_notification(self, info):
        return StockNotification.objects.all()
