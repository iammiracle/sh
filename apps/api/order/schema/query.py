"""
Order queries
"""
import graphene
from django.shortcuts import get_object_or_404

from django.utils.translation import gettext_lazy as _
from graphene_django import DjangoListField
from graphql_jwt.decorators import login_required

from account.constants import UserType
from account.models import  Customer

from account.decorators import customer_required, client_required
from order.models import OrderLine, Order

from .types import OrderType, OrderLineType ,OrderReportType
from datetime import date, datetime, timedelta
from django.db.models import Sum, Count ,Q
from product.models import Product, Category
from order.constants import OrderStatus 
from order.utils import get_product_count, get_order_statics


class OrderQuery(graphene.ObjectType):
    all_orders = DjangoListField(OrderType)
    my_orders = DjangoListField(OrderType)
    search_order = graphene.List(OrderType,
        email=graphene.String(required=True, description=_('Customer Email')),
        number=graphene.String(required=True, description=_('Order Number')),
        description=_('Search order'),
    )
    get_order = graphene.Field(
        OrderType,
        id=graphene.ID(),
        uuid=graphene.UUID(),
        description=_('Get order by id'),
    )
    my_order_lines = DjangoListField(OrderLineType)
    get_order_line = graphene.Field(
        OrderLineType,
        id=graphene.UUID(),
        uuid=graphene.UUID(),
        description=_('Get order line by id'),
    )
    get_guest_customer_order = graphene.Field(
        OrderType,
        uuid=graphene.UUID(),
        description=_('Get order by UUD'),
    )
    dashboard_report = graphene.Field(OrderReportType)
    
    def resolve_dashboard_report(self, info, **kwargs):

        today = date.today()
        one_week_ago = datetime.today() - timedelta(days=7)
        today_filter = dict(created_at__date=today)
        week_filter = dict(created_at__gte=one_week_ago)
        
        orders = Order.objects.filter(**today_filter)
        order_lines = OrderLine.objects.filter(order__status=OrderStatus.CONFIRMED,**today_filter)
       
        return {
            "today_orders": orders.count(),
            "today_revenue":  orders.filter(status=OrderStatus.CONFIRMED).aggregate(price_total=Sum("total_price"))['price_total'] or 0,
            "total_customers":  Customer.objects.count(),
            "today_customers":  Customer.objects.filter(**today_filter).count(),
            "total_categories": Category.objects.count(),
            "total_products": Product.objects.count(),
            "today_products": Product.objects.filter(**today_filter).count(),
            "total_orders": Order.objects.count(),
            "today_sold_products": order_lines.aggregate(product_count=Count("product"))['product_count'] or 0,
            "recent_orders": Order.objects.all().order_by('-created_at')[:10],
            "top_sold_products": [ {"product": product.get('product') , "sold_amount": product.get('count') }  for product in get_product_count([ order.product for order in order_lines ])[:10] ],
            "order_statics": get_order_statics(Order.objects.all()),
            "week_orders": Order.objects.filter(**week_filter).count(),
            "week_revenue":  Order.objects.filter(status=OrderStatus.CONFIRMED,**week_filter).aggregate(price_total=Sum("total_price"))['price_total'] or 0,
            "week_customers":  Customer.objects.filter(**week_filter).count(),
            "week_top_sold_products": [ {"product": product.get('product') , "sold_amount": product.get('count') }  for product in get_product_count([ order.product for order in OrderLine.objects.filter(order__status=OrderStatus.CONFIRMED,**week_filter) ])[:10] ],
        }

    def resolve_get_guest_customer_order(self, info, **kwargs):
        return Order.objects.all().filter(status='draft', uuid=kwargs.get('uuid')).order_by('-created_at').first()

    @client_required
    @login_required
    def resolve_all_orders(self, info):
        return Order.objects.all()

    @login_required
    def resolve_my_orders(self, info):
        return info.context.user.orders.all()

    @login_required
    def resolve_get_order(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        order = get_object_or_404(Order, **kwargs)
        if (
            info.context.user.user_type != UserType.CLIENT
            and order.user != info.context.user
        ):
            raise Exception('This order does not belong to user')
        return order

    @customer_required
    @login_required
    def resolve_my_order_lines(self, info):
        return OrderLine.objects.filter(order__user=info.context.user)

    @customer_required
    @login_required
    def resolve_get_order_line(self, info, **kwargs):
        if len(kwargs) != 1:
            raise Exception('Id or uuid are required. Just one of them')
        # order_line = get_object_or_404(OrderLine, **kwargs)
        # if order_line.order.user != info.context.user:
        #     raise Exception('This order line does not belong to user')
        order = kwargs.get('id')
        customer = kwargs.get('uuid')
        if customer and order:
            order_line = OrderLine.objects.filter(order__uuid=order, order__customer__uuid=customer).first()
        elif customer:
            order_line = OrderLine.objects.filter(order__customer__uuid=customer).first()
        else:
            order_line = OrderLine.objects.filter(order__uuid=order).first()
        return order_line
    
    def resolve_search_order(self, info, **kwargs):
        email = kwargs.get('email')
        number = kwargs.get('number')
        orders = Order.objects.filter(customer__email=email, number=number)
        return orders

