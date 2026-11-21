"""
Root GraphQL schema for SellHustle API.
"""
import datetime

import graphene
import graphql_jwt
from django.conf import settings
from graphql_jwt.exceptions import JSONWebTokenError, PermissionDenied
from graphql_jwt.refresh_token.shortcuts import create_refresh_token, get_refresh_token
from graphql_jwt.shortcuts import get_token
from graphql_jwt.utils import jwt_payload

from account.models import User
from account.schema import AccountMutation, AccountQuery, UserType, account_types
from marketing.schema import MarketingMutation, MarketingQuery, marketing_types
from order.schema import OrderMutation, OrderQuery, order_types
from payment.schema import (
    PaymentMutation,
    PaymentQuery,
    PayoutMutation,
    PayoutQuery,
    payment_types,
    payout_types,
)
from product.schema import ProductMutation, ProductQuery, product_types
from shbackend.auth_exchange import consume_auth_code, issue_auth_code
from shbackend.token_revocation import revoke_access_token
from shipping.schema import ShippingMutation, ShippingQuery, shipping_types
from tenant.schema import StoreMutation, StoreQuery, tenant_types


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


def update_last_jwt_iat(user: User, last_jwt_iat: datetime.datetime) -> None:
    """
    Record the latest JWT issued-at timestamp on the global public-schema User.
    """
    user.last_jwt_iat = last_jwt_iat
    user.save(update_fields=["last_jwt_iat"])


class CustomJSONWebToken(graphql_jwt.JSONWebTokenMutation):
    user = graphene.Field(UserType)
    auth_code = graphene.String(
        description="Short-lived, single-use exchange code for cross-subdomain SSO."
    )

    @classmethod
    def resolve(cls, root, info, **kwargs):
        return cls(
            user=info.context.user,
            auth_code=issue_auth_code(info.context.user.id),
        )

    @classmethod
    def mutate(cls, root, info, **kwargs):
        result = super().mutate(root, info, **kwargs)
        update_last_jwt_iat(
            result.user,
            datetime.datetime.fromtimestamp(
                result.payload["origIat"], tz=datetime.timezone.utc
            ),
        )
        return result


class CustomRefresh(graphql_jwt.Refresh):
    @classmethod
    def mutate(cls, *args, **kwargs):
        result = super().mutate(*args, **kwargs)
        user = User.objects.get(email=result.payload["email"])
        update_last_jwt_iat(
            user,
            datetime.datetime.fromtimestamp(
                result.payload["origIat"], tz=datetime.timezone.utc
            ),
        )
        return result


class ExchangeAuthCode(graphene.Mutation):
    """
    Exchange a short-lived, single-use authCode for HttpOnly browser cookies.
    No token is returned in the JSON response.
    """

    class Arguments:
        code = graphene.String(required=True)

    user = graphene.Field(UserType)

    @classmethod
    def mutate(cls, root, info, code: str):
        user_id = consume_auth_code(code)
        if user_id is None:
            raise PermissionDenied("Invalid or expired exchange code")

        try:
            user = User.objects.get(id=user_id, is_active=True)
        except User.DoesNotExist as exc:
            raise PermissionDenied("Invalid or expired exchange code") from exc

        payload = jwt_payload(user, info.context)
        info.context.jwt_token = get_token(user, info.context)
        info.context.jwt_refresh_token = create_refresh_token(user)
        update_last_jwt_iat(
            user,
            datetime.datetime.fromtimestamp(
                payload["origIat"], tz=datetime.timezone.utc
            ),
        )
        return cls(user=user)


class Logout(graphene.Mutation):
    """Clear both HttpOnly auth cookies."""

    ok = graphene.Boolean(required=True)

    @classmethod
    def mutate(cls, root, info):
        context = info.context
        revoke_access_token(context)
        refresh_token = context.COOKIES.get(
            settings.GRAPHQL_JWT["JWT_REFRESH_TOKEN_COOKIE_NAME"]
        )
        if refresh_token:
            try:
                # Revoke the database-backed token as well as clearing the
                # cookie, so a copied cookie cannot be refreshed after logout.
                get_refresh_token(refresh_token, context).revoke(context)
            except JSONWebTokenError:
                # Already rotated, revoked or expired: clearing is enough.
                pass
        context.delete_jwt_cookie = True
        context.delete_refresh_token_cookie = True
        return cls(ok=True)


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
    exchange_auth_code = ExchangeAuthCode.Field()
    logout = Logout.Field()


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
