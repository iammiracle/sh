"""
Order constants
"""
from django.db.models import TextChoices
from django.utils.translation import gettext_lazy as _


class OrderStatus(TextChoices):
    DRAFT = 'draft', _('Draft')  # order created by customers
    CONFIRMED = 'confirmed', _('Confirmed')  # order confirmed when customers pay
    PACKED = 'packed', _('Packed')  # order is ready for shipment
    SHIPPED = 'shipped', _('Shipped')  # order is shipped
    # PICKUP = 'pickup', _('Pickup')  # order is picked up by customer
    DELIVERED = 'delivered', _('Delivered')  # order is delivered
    RETURNED = 'returned', _('Returned')  # order with all items marked as returned
    CANCELED = 'canceled', _('Canceled')  # permanently canceled order

    # UNFULFILLED = 'unfulfilled', _('Unfulfilled')  # order with no items marked as fulfilled
    # PARTIALLY_FULFILLED = 'partially fulfilled', _('Partially fulfilled')  # order with some items marked as fulfilled
    # FULFILLED = 'fulfilled', _('Fulfilled')  # order with all items marked as fulfilled
    # PARTIALLY_RETURNED = 'partially_returned', _('Partially returned')  # order with some items marked as returned



class FulfillmentStatus(TextChoices):
    FULFILLED = 'fulfilled', _(
        'Fulfilled'
    )  # group of products in an order marked as fulfilled
    REFUNDED = 'refunded', _('Refunded')  # group of refunded products
    RETURNED = 'returned', _('Returned')  # group of returned products
    REFUNDED_AND_RETURNED = 'refunded_and_returned', _(
        'Refunded and returned'
    )  # group of returned and replaced products
    REPLACED = 'replaced', _('Replaced')  # group of replaced products
    CANCELED = 'canceled', _(
        'Canceled'
    )  # fulfilled group of products in an order marked as canceled
    WAITING_FOR_APPROVAL = 'waiting_for_approval', _(
        'Waiting for approval'
    )  # group of products waiting for approval


class DiscountValueType(TextChoices):
    FIXED = 'fixed', _('fixed')
    PERCENTAGE = 'percentage', _('%')


class OrderDiscountType(TextChoices):
    VOUCHER = 'voucher', _('Voucher')
    MANUAL = 'manual', _('Manual')


class VoucherType:
    SHIPPING = 'shipping', _('Entire order')
    ENTIRE_ORDER = 'entire_order', _('Shipping')
    SPECIFIC_PRODUCT = 'specific_product', _(
        'Specific products, collections and categories'
    )
