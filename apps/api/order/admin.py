"""
Order admin
"""
from django.contrib import admin

from order.models import Order, OrderLine


class OrderLineInline(admin.StackedInline):
    model = OrderLine
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    inlines = [OrderLineInline]
