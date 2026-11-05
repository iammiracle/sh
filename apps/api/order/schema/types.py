"""
Order types
"""
import graphene

from graphene_django import DjangoObjectType

from common.types import MeasurementType
from order.models import Order, OrderLine
from product.schema.types import ProductGraphqlType

class OrderType(DjangoObjectType):
    """
    Order Type
    """
    weight = graphene.Field(MeasurementType)

    class Meta:
        model = Order
        # exclude = ('id', )

    def resolve_weight(self, info):
        return {
            'measurement': self.weight.value,
            'unit': self.weight.unit,
        }


class OrderLineType(DjangoObjectType):
    """
    Order Line Type
    """

    class Meta:
        model = OrderLine
        exclude = ('id', )        

class OrderStaticsType(graphene.ObjectType):
    confirmed = graphene.Int()
    delivered = graphene.Int()
    cancelled = graphene.Int()
    
class SoldProductType(graphene.ObjectType):
    product = graphene.Field(ProductGraphqlType)
    sold_amount = graphene.Int()

class OrderReportType(graphene.ObjectType):
    today_orders = graphene.Int()
    today_revenue  = graphene.Float()
    total_customers = graphene.Int()
    today_customers = graphene.Int()
    total_categories = graphene.Int()
    total_products = graphene.Int()
    today_products = graphene.Int()
    total_orders = graphene.Int()
    today_sold_products = graphene.Int()
    recent_orders = graphene.List(OrderType)
    top_sold_products = graphene.List(SoldProductType)
    order_statics = graphene.Field(OrderStaticsType)
    
    week_orders = graphene.Int()
    week_revenue = graphene.Float()
    week_customers = graphene.Int()
    week_top_sold_products = graphene.List(SoldProductType)
    
    
    
    
    
    