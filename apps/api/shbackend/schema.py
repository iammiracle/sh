import datetime
from typing import Optional

import graphene
import graphql_jwt

from django_tenants.utils import get_public_schema_name, schema_context
from graphql_jwt.refresh_token.shortcuts import get_refresh_token
from graphql_jwt.refresh_token.signals import refresh_token_rotated
from graphql_jwt.refresh_token.utils import get_refresh_token_model

from graphql_jwt import exceptions
from django.utils.translation import gettext as _

from django.db import connection

from account.constants import UserType as UserChoicesType
from account.models import User
from account.schema import (
    account_types,
    AccountQuery,
    AccountMutation,
    UserType,
)
from payment.schema import payment_types, PaymentQuery, PaymentMutation
from payment.schema import payout_types, PayoutQuery, PayoutMutation
from order.schema import order_types, OrderQuery, OrderMutation
from product.schema import product_types, ProductQuery, ProductMutation
# from tenant.schema import tenant_types, TenantQuery, TenantMutation
from tenant.schema import tenant_types, StoreQuery, StoreMutation

from shipping.schema import shipping_types,ShippingQuery ,ShippingMutation
from marketing.schema import marketing_types, MarketingQuery, MarketingMutation



class Query(
    AccountQuery,
    PaymentQuery,
    OrderQuery,
    ProductQuery,
    PayoutQuery,
    StoreQuery,
    ShippingQuery,
    MarketingQuery,
    graphene.ObjectType,
):
    ...


def update_last_jwt_iat(user, last_jwt_iat):
    if user.user_type != UserChoicesType.CLIENT:
        return

    email = user.email
    with schema_context(get_public_schema_name()):
        updated_user = User.objects.get(email=email)
        updated_user.last_jwt_iat = last_jwt_iat
        updated_user.save()

        for schema_name in updated_user.tenants.values_list(
            'schema_name', flat=True
        ):
            with schema_context(schema_name):
                updated_user = User.objects.get(email=email)
                updated_user.last_jwt_iat = last_jwt_iat
                updated_user.save()


def sync_refresh_tokens(
    user: User,
    old_refresh_token: Optional[str],
    new_refresh_token: str,
    sender,
    context,
) -> None:
    if user.user_type != UserChoicesType.CLIENT:
        return

    email = user.email
    schema_name = connection.schema_name
    refresh_token_model = get_refresh_token_model()
    with schema_context(get_public_schema_name()):
        updated_user = User.objects.get(email=email)
        if schema_name != get_public_schema_name():
            try:
                old_refresh_token = get_refresh_token(
                    old_refresh_token, context
                )
            except Exception as e:
                old_refresh_token = refresh_token_model.objects.filter(
                    user=updated_user, revoked__isnull=True
                ).first()

            refresh_token_model.objects.create(
                user=updated_user, token=new_refresh_token
            )
            if old_refresh_token:
                refresh_token_rotated.send(
                    sender=sender,
                    request=context,
                    refresh_token=old_refresh_token,
                    refresh_token_issued=new_refresh_token,
                )
        for tenant_schema_name in updated_user.tenants.values_list(
            'schema_name', flat=True
        ).exclude(schema_name=schema_name):
            with schema_context(tenant_schema_name):
                tenant_updated_user = User.objects.get(email=email)
                try:
                    tenant_old_refresh_token = get_refresh_token(
                        old_refresh_token, context
                    )
                except Exception as e:
                    tenant_old_refresh_token = (
                        refresh_token_model.objects.filter(
                            user=tenant_updated_user, revoked__isnull=True
                        ).first()
                    )

                refresh_token_model.objects.create(
                    user=tenant_updated_user, token=new_refresh_token
                )
                if tenant_old_refresh_token:
                    refresh_token_rotated.send(
                        sender=sender,
                        request=context,
                        refresh_token=tenant_old_refresh_token,
                        refresh_token_issued=new_refresh_token,
                    )


class CustomJSONWebToken(graphql_jwt.JSONWebTokenMutation):
    user = graphene.Field(UserType)

    @classmethod
    def resolve(cls, root, info, **kwargs):
        return cls(user=info.context.user)

    @classmethod
    def mutate(cls, root, info, **kwargs):
        result = super(CustomJSONWebToken, cls).mutate(root, info, **kwargs)
        if connection.schema_name != get_public_schema_name() and result.user.user_type == UserChoicesType.CLIENT:
            raise exceptions.JSONWebTokenError(_("If you are the store owner, you cant login here"))
        
        # elif connection.schema_name == get_public_schema_name() and result.user.user_type == UserChoicesType.CUSTOMER:
        #     raise exceptions.JSONWebTokenError(_("You cant login here"))

        result.refresh_token = str(result.refresh_token)
        update_last_jwt_iat(
            result.user,
            datetime.datetime.fromtimestamp(
                result.payload['origIat'], tz=datetime.timezone.utc
            ),
        )
        sync_refresh_tokens(
            result.user,
            None,
            result.refresh_token,
            cls,
            info.context,
        )

        return result


class CustomRefresh(graphql_jwt.Refresh):
    @classmethod
    def mutate(cls, *arg, **kwargs):
        result = super(CustomRefresh, cls).mutate(*arg, **kwargs)
        result.refresh_token = str(result.refresh_token)
        user = User.objects.get(email=result.payload['email'])
        update_last_jwt_iat(
            user,
            datetime.datetime.fromtimestamp(
                result.payload['origIat'], tz=datetime.timezone.utc
            ),
        )
        sync_refresh_tokens(
            user,
            kwargs.get('refresh_token'),
            result.refresh_token,
            cls,
            arg[1].context,
        )
        return result


class Mutation(
    AccountMutation,
    OrderMutation,
    PaymentMutation,
    PayoutMutation,
    ProductMutation,
    StoreMutation,
    ShippingMutation,
    MarketingMutation,
    graphene.ObjectType,
):
    token_auth = CustomJSONWebToken.Field()
    verify_token = graphql_jwt.Verify.Field()
    refresh_token = CustomRefresh.Field()


schema = graphene.Schema(
    query=Query,
    mutation=Mutation,
    types=account_types
    + order_types
    + payment_types
    + payout_types
    + product_types
    + tenant_types
    + shipping_types
    + marketing_types,
)
