"""
Allowed order status transitions performed by store merchants.
"""
from order.constants import OrderStatus

ALLOWED_MERCHANT_STATUS_TRANSITIONS = {
    OrderStatus.DRAFT: {OrderStatus.CANCELED},
    OrderStatus.CONFIRMED: {OrderStatus.PACKED, OrderStatus.SHIPPED},
    OrderStatus.PACKED: {OrderStatus.SHIPPED, OrderStatus.DELIVERED},
    OrderStatus.SHIPPED: {OrderStatus.DELIVERED},
    OrderStatus.DELIVERED: {OrderStatus.RETURNED},
    OrderStatus.RETURNED: set(),
    OrderStatus.CANCELED: set(),
}
