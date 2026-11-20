"""
Marketing input
"""
import graphene
from django.utils.translation import gettext_lazy as _


class CreateEmailSubscribersInput(graphene.InputObjectType):
    email = graphene.String(required=True, description=_('Email'))
    name = graphene.String(required=False)


class StockNotificationInput(graphene.InputObjectType):
    email = graphene.String(required=True, description=_('Email'))
    name = graphene.String(required=False)
    product = graphene.UUID(required=True)
