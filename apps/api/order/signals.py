"""Keep order line subtotals and order totals consistent.

The serializers set these values explicitly, but admin/management writes still
go through the model. Signals also cover deletes, where the serializer is not
involved.
"""
from django.db.models.signals import post_delete, post_save, pre_save
from django.dispatch import receiver

from . import models


@receiver(pre_save, sender=models.OrderLine)
def compute_line_price_subtotal(sender, instance: models.OrderLine, **kwargs):
    instance.price_subtotal = instance.quantity * instance.unit_price


def _recalculate_order(order_id):
    order = models.Order.objects.filter(pk=order_id).first()
    if order is not None:
        order.get_total_price()


@receiver(post_save, sender=models.OrderLine)
def update_order_total_on_line_save(sender, instance: models.OrderLine, **kwargs):
    _recalculate_order(instance.order_id)


@receiver(post_delete, sender=models.OrderLine)
def update_order_total_on_line_delete(sender, instance: models.OrderLine, **kwargs):
    _recalculate_order(instance.order_id)
