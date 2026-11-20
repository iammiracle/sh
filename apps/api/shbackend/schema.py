"""
Root GraphQL schema for SellHustle API.
"""
import datetime

import graphene
import graphql_jwt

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

    @classmethod
    def resolve(cls, root, info, **kwargs):
        return cls(user=info.context.user)

    @classmethod
    def mutate(cls, root, info, **kwargs):
        result = super().mutate(root, info, **kwargs)
        result.refresh_token = str(result.refresh_token)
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
        result.refresh_token = str(result.refresh_token)
        user = User.objects.get(email=result.payload["email"])
        update_last_jwt_iat(
            user,
            datetime.datetime.fromtimestamp(
                result.payload["origIat"], tz=datetime.timezone.utc
            ),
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
