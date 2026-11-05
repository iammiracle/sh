"""
Mutation
"""
import graphene

from django.utils.translation import gettext_lazy as _
from rest_framework import serializers
from django.shortcuts import get_object_or_404

from common.mutation import BaseSerializerMutation, BaseMutation
from common.types import CustomErrorType
from ..serializers import  EmailSubscribesSerializer , StockNotificationSerializer
from .types import StockNotificationType, EmailSubscribersType
from marketing.schema.input import CreateEmailSubscribersInput, StockNotificationInput
from ..models import EmailSubscribers , StockNotification
from graphql_jwt.decorators import login_required

class CreateEmailSubscriber(BaseMutation):
    class Arguments:
        input = CreateEmailSubscribersInput()

    subscribers = graphene.Field(EmailSubscribersType)
        
    @classmethod
    def mutate(cls, root, info, **kwargs):
        serializer_kwargs = {
            'data': kwargs.get('input'),
            'context': {'request': info.context},
        }
        serializer = EmailSubscribesSerializer(**serializer_kwargs)
        if serializer.is_valid():
            subscribers: EmailSubscribers = serializer.save()
            return cls(ok=True, subscribers=subscribers)
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class CreateStockNotification(BaseMutation):
    """
    Stock Notification 
    """
    class Arguments:
        input = StockNotificationInput()
    
    stock_notification = graphene.Field(StockNotificationType)
        
    @classmethod
    def mutate(cls, root, info, **kwargs):
        serializer_kwargs = {
            'data': kwargs.get('input'),
            'context': {'request': info.context},
        }
        serializer = StockNotificationSerializer(**serializer_kwargs)
        if serializer.is_valid():
            stock_notification: StockNotification = serializer.save()
            return cls(ok=True, stock_notification=stock_notification)
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class DeleteStockNotification(BaseMutation):
    """
    Delete Stock Notification 
    """
    class Arguments:
        id = graphene.ID(required=True)
    
    @classmethod
    @login_required
    def mutate(cls, root, info, id):
        stock_notification = get_object_or_404(StockNotification, id=id)
        stock_notification.delete()
        return DeleteStockNotification(ok=True)

class DeleteEmailSubscriber(BaseMutation):
    """
    Delete EmailSubscribers
    """
    class Arguments:
        id = graphene.ID(required=True)
    
    @classmethod
    @login_required
    def mutate(cls, root, info, id):
        subscribers = get_object_or_404(EmailSubscribers, id=id)
        subscribers.delete()
        return DeleteEmailSubscriber(ok=True)
    
# class UpdateEmailSubscriber(BaseMutation):
#     """
#     Update EmailSubscriber
#     """
#     email_subscriber = graphene.Field(EmailSubscribersType)

#     class Arguments:
#         id = graphene.ID(required=True, description=_('EmailSubscribers ID'))
#         input = CreateEmailSubscribersInput(required=True)

#     @classmethod
#     # @login_required
#     def mutate(cls, root, info, id, input):
#         subscriber: EmailSubscribers = get_object_or_404(EmailSubscribers, id=id)
#         serializer_kwargs = {
#             'instance': subscriber,
#             'data': input,
#             'partial': True,
#             'context': {'request': info.context},
#         }
#         serializer = EmailSubscribesSerializer(**serializer_kwargs)
#         if serializer.is_valid():
#             email_subscriber: EmailSubscribers = serializer.save()
#             return cls(ok=True, email_subscriber=email_subscriber)
#         errors = CustomErrorType.from_errors(serializer.errors)
#         return cls(errors=errors)

# class UpdateStockNotification(BaseMutation):
#     """
#     Update Stock Notification
#     """
#     stock_notification = graphene.Field(StockNotificationType)
    

#     class Arguments:
#         id = graphene.ID(required=True, description=_('Stock Notification ID'))
#         input = StockNotificationInput(required=True)

#     @classmethod
#     # @login_required
#     def mutate(cls, root, info, id, input):
#         stock_notification: EmailSubscribers = get_object_or_404(StockNotification, id=id)
#         serializer_kwargs = {
#             'instance': stock_notification,
#             'data': input,
#             'partial': True,
#             'context': {'request': info.context},
#         }
#         serializer = StockNotificationSerializer(**serializer_kwargs)
#         if serializer.is_valid():
#             stock_notification: StockNotification = serializer.save()
#             return cls(ok=True, stock_notification=stock_notification)
#         errors = CustomErrorType.from_errors(serializer.errors)
#         return cls(errors=errors)


class MarketingMutation(graphene.ObjectType):
    create_email_subscribers = CreateEmailSubscriber.Field(description=_('Subscribe to store'))
    create_stock_notification = CreateStockNotification.Field(description=_('Stock Notification'))
    delete_stock_notification = DeleteStockNotification.Field(description=_('Delete Stock Notification'))
    delete_email_subscriber = DeleteEmailSubscriber.Field(description=_('Delete Email Subscriber'))
    # update_email_subscriber = UpdateEmailSubscriber.Field(description=_('Update Email Subscriber'))
    # update_stock_notification = UpdateStockNotification.Field(description=_('Update Stock Notification'))
