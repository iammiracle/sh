from django.dispatch import receiver
from django.db.models.signals import post_save, pre_delete, pre_save
from . import models
import decimal


@receiver(pre_save, sender=models.OrderLine)
def compute_line_price_subtotal(sender, instance: models.OrderLine, **kwargs):
    instance.price_subtotal = instance.quantity * instance.unit_price
    instance.order.total_price = instance.quantity * instance.unit_price

@receiver(post_save, sender=models.OrderLine)
def compute_line_price_subtotal(sender, instance: models.OrderLine, **kwargs):
    total_line_price = sum([x.price_subtotal for x in instance.order.lines.all()])
    if instance.order.shipping:
        total_line_price = total_line_price + decimal.Decimal(instance.order.shipping.price)
    instance.order.total_price = total_line_price
    instance.order.save()


@receiver(post_save, sender=models.Order)
def compute_total(sender, instance: models.Order, **kwargs):
    total_line_price = sum([x.price_subtotal for x in instance.lines.all()])
    if instance.shipping:
        total_line_price = total_line_price + decimal.Decimal(instance.shipping.price)
    instance.total_price = total_line_price
