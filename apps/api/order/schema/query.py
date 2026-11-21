"""
Order queries with strict merchant/owner authorization.
"""
from datetime import date, datetime, timedelta

import graphene
from django.db.models import Count, Sum
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from graphene_django import DjangoListField
from graphql_jwt.decorators import login_required

from account.decorators import (
    customer_required,
    is_store_merchant,
    merchant_required,
)
from customer.models import Customer
from order.constants import OrderStatus
from order.models import Order, OrderLine
from order.utils import get_order_statics, get_product_count
from product.models import Category, Product

from .types import OrderLineType, OrderReportType, OrderType


class OrderQuery(graphene.ObjectType):
    all_orders = DjangoListField(OrderType)
    my_orders = DjangoListField(OrderType)
    search_order = graphene.List(
        OrderType,
        email=graphene.String(required=True, description=_("Customer Email")),
        number=graphene.String(required=True, description=_("Order Number")),
        description=_("Search order"),
    )
    get_order = graphene.Field(
        OrderType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_("Get order by id or uuid"),
    )
    my_order_lines = DjangoListField(OrderLineType)
    get_order_line = graphene.Field(
        OrderLineType,
        id=graphene.UUID(),
        uuid=graphene.UUID(),
        description=_("Get order line by id or uuid"),
    )
    get_guest_customer_order = graphene.Field(
        OrderType,
        uuid=graphene.UUID(required=True),
        email=graphene.String(
            description=_("Customer email for a guest order with a linked customer")
        ),
        description=_("Get a guest order by its UUID and customer email"),
    )
    dashboard_report = graphene.Field(OrderReportType)

    @merchant_required
    @login_required
    def resolve_dashboard_report(self, info, **kwargs):
        today = date.today()
        one_week_ago = datetime.today() - timedelta(days=7)
        today_filter = dict(created_at__date=today)
        week_filter = dict(created_at__gte=one_week_ago)

        orders = Order.objects.filter(**today_filter)
        order_lines = OrderLine.objects.filter(
            order__status=OrderStatus.CONFIRMED, **today_filter
        )

        return {
            "today_orders": orders.count(),
            "today_revenue": orders.filter(
                status=OrderStatus.CONFIRMED
            ).aggregate(price_total=Sum("total_price"))["price_total"]
            or 0,
            "total_customers": Customer.objects.count(),
            "today_customers": Customer.objects.filter(**today_filter).count(),
            "total_categories": Category.objects.count(),
            "total_products": Product.objects.count(),
            "today_products": Product.objects.filter(**today_filter).count(),
            "total_orders": Order.objects.count(),
            "today_sold_products": order_lines.aggregate(
                product_count=Count("product")
            )["product_count"]
            or 0,
            "recent_orders": Order.objects.all().order_by("-created_at")[:10],
            "top_sold_products": [
                {
                    "product": product.get("product"),
                    "sold_amount": product.get("count"),
                }
                for product in get_product_count(
                    [line.product for line in order_lines]
                )[:10]
            ],
            "order_statics": get_order_statics(Order.objects.all()),
            "week_orders": Order.objects.filter(**week_filter).count(),
            "week_revenue": Order.objects.filter(
                status=OrderStatus.CONFIRMED, **week_filter
            ).aggregate(price_total=Sum("total_price"))["price_total"]
            or 0,
            "week_customers": Customer.objects.filter(**week_filter).count(),
            "week_top_sold_products": [
                {
                    "product": product.get("product"),
                    "sold_amount": product.get("count"),
                }
                for product in get_product_count(
                    [
                        line.product
                        for line in OrderLine.objects.filter(
                            order__status=OrderStatus.CONFIRMED, **week_filter
                        )
                    ]
                )[:10]
            ],
        }

    def resolve_get_guest_customer_order(self, info, uuid, email=None):
        user = info.context.user
        order = Order.objects.filter(uuid=uuid).first()
        if order is None:
            return None
        if is_store_merchant(user, getattr(info.context, "tenant", None)):
            return order
        # A guest order has no user; its unguessable UUID is the capability.
        # It stays valid after payment so the guest can see the confirmation.
        if order.user_id is None:
            if order.customer_id is not None:
                # New guest orders also link the customer record. Require the
                # email as a second factor if the UUID leaks.
                if (
                    not email
                    or order.customer.email.lower() != email.strip().lower()
                ):
                    raise PermissionError(
                        "The customer email is required for this order"
                    )
            return order
        if user and user.is_authenticated and order.user_id == user.id:
            return order
        raise PermissionError("This order does not belong to the user")

    @merchant_required
    @login_required
    def resolve_all_orders(self, info):
        return Order.objects.all()

    @login_required
    def resolve_my_orders(self, info):
        return Order.objects.filter(user=info.context.user)

    @login_required
    def resolve_get_order(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        order = get_object_or_404(Order, **kwargs)
        if (
            not is_store_merchant(
                info.context.user, getattr(info.context, "tenant", None)
            )
            and order.user != info.context.user
        ):
            raise PermissionError("This order does not belong to the user")
        return order

    @customer_required
    @login_required
    def resolve_my_order_lines(self, info):
        return OrderLine.objects.filter(order__user=info.context.user)

    @customer_required
    @login_required
    def resolve_get_order_line(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception("Id or uuid are required. Just one of them")
        order_line = get_object_or_404(OrderLine, **kwargs)
        if (
            not is_store_merchant(
                info.context.user, getattr(info.context, "tenant", None)
            )
            and order_line.order.user != info.context.user
        ):
            raise PermissionError("This order line does not belong to the user")
        return order_line

    @merchant_required
    @login_required
    def resolve_search_order(self, info, email, number):
        return Order.objects.filter(customer__email=email, number=number)
