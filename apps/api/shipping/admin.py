from django.contrib import admin
from shipping.models import Shipping
from common.admin import HideInPublicMixin
# Register your models here.

# @admin.register(Shipping)
# class ShippingAdmin(HideInPublicMixin, admin.ModelAdmin):
#     model = AttributeValue