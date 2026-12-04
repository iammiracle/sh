"""
Payment admin
"""
from django.contrib import admin

from payment.models import Payment, Payout


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ["uuid"]


@admin.register(Payout)
class PayoutAdmin(admin.ModelAdmin):
    list_display = ["uuid"]
