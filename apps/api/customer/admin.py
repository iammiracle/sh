"""
Store-scoped Customer and Address admin.
"""
from django.contrib import admin

from common.admin import HideInPublicMixin
from customer.models import Address, Customer


class AddressInline(admin.StackedInline):
    model = Address
    extra = 0


@admin.register(Customer)
class CustomerAdmin(HideInPublicMixin, admin.ModelAdmin):
    list_display = ("email", "first_name", "last_name", "phone_number", "created_at")
    search_fields = ("email", "first_name", "last_name")
    inlines = (AddressInline,)


@admin.register(Address)
class AddressAdmin(HideInPublicMixin, admin.ModelAdmin):
    list_display = ("street_address", "city", "country", "address_type", "customer")
    list_filter = ("address_type", "country")
