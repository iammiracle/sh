"""
Marketing mutations (public opt-in, merchant-only deletion).
"""
from typing import cast

import graphene
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from graphql_jwt.decorators import login_required

from account.decorators import merchant_required
from common.mutation import BaseMutation
from common.types import CustomErrorType
from marketing.schema.input import (
    CreateEmailSubscribersInput,
    StockNotificationInput,
)

from ..models import EmailSubscribers, StockNotification
from ..serializers import (
    EmailSubscribesSerializer,
    StockNotificationSerializer,
)
from .types import EmailSubscribersType, StockNotificationType


class CreateEmailSubscriber(BaseMutation):
    class Arguments:
        input = CreateEmailSubscribersInput()

    subscribers = graphene.Field(EmailSubscribersType)

    @classmethod
    def mutate(cls, root, info, **kwargs):
        serializer = EmailSubscribesSerializer(
            data=kwargs.get("input"),
            context={"request": info.context},
        )
        if serializer.is_valid():
            subscribers = cast(EmailSubscribers, serializer.save())
            return cls(ok=True, subscribers=subscribers)
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class CreateStockNotification(BaseMutation):
    class Arguments:
        input = StockNotificationInput()

    stock_notification = graphene.Field(StockNotificationType)

    @classmethod
    def mutate(cls, root, info, **kwargs):
        serializer = StockNotificationSerializer(
            data=kwargs.get("input"),
            context={"request": info.context},
        )
        if serializer.is_valid():
            stock_notification = cast(
                StockNotification, serializer.save()
            )
            return cls(ok=True, stock_notification=stock_notification)
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class DeleteStockNotification(BaseMutation):
    class Arguments:
        id = graphene.ID(required=True)

    @classmethod
    @merchant_required
    @login_required
    def mutate(cls, root, info, id):
        stock_notification = get_object_or_404(StockNotification, id=id)
        stock_notification.delete()
        return cls(ok=True)


class DeleteEmailSubscriber(BaseMutation):
    class Arguments:
        id = graphene.ID(required=True)

    @classmethod
    @merchant_required
    @login_required
    def mutate(cls, root, info, id):
        subscriber = get_object_or_404(EmailSubscribers, id=id)
        subscriber.delete()
        return cls(ok=True)


class MarketingMutation(graphene.ObjectType):
    create_email_subscribers = CreateEmailSubscriber.Field(
        description=_("Subscribe to store")
    )
    create_stock_notification = CreateStockNotification.Field(
        description=_("Stock Notification")
    )
    delete_stock_notification = DeleteStockNotification.Field(
        description=_("Delete Stock Notification")
    )
    delete_email_subscriber = DeleteEmailSubscriber.Field(
        description=_("Delete Email Subscriber")
    )
