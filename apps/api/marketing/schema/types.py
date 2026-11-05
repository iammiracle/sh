"""
Marketing types
"""
import graphene
from graphene_django import DjangoObjectType
from ..models import EmailSubscribers, StockNotification

class EmailSubscribersType(DjangoObjectType):
    
    class Meta:
        model = EmailSubscribers

class StockNotificationType(DjangoObjectType):
    class Meta:
        model = StockNotification