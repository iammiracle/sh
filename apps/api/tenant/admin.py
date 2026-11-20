"""
Store & Domain admin configuration.
"""
from django.contrib import admin
from django_tenants.admin import TenantAdminMixin

from common.admin import HideInTenantMixin

from .models import Domain, Store, StoreMembership


class DomainInline(admin.TabularInline):
    model = Domain
    extra = 0


class StoreMembershipInline(admin.TabularInline):
    model = StoreMembership
    extra = 0


@admin.register(Store)
class StoreAdmin(HideInTenantMixin, TenantAdminMixin, admin.ModelAdmin):
    list_display = (
        "name",
        "schema_name",
        "is_active",
        "created_on",
        "get_admin_link",
        "owner",
    )
    list_filter = ("is_active",)
    readonly_fields = ("created_on",)
    search_fields = ("schema_name", "name")
    inlines = [DomainInline, StoreMembershipInline]
