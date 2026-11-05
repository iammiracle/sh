"""
Tenant admin
"""
from django.contrib import admin
from django_tenants.admin import TenantAdminMixin

from common.admin import HideInTenantMixin
from .models import Tenant, Domain, Store


class DomainInline(admin.TabularInline):
    """
    Domain inline
    """

    model = Domain
    extra = 0


@admin.register(Tenant)
class TenantAdmin(HideInTenantMixin, TenantAdminMixin, admin.ModelAdmin):
    """
    Tenant admin
    """

    list_display = (
        'business_name',
        'is_active',
        'created_on',
        'get_admin_link',
        'user',
    )
    list_filter = ('is_active',)
    readonly_fields = ('created_on',)
    search_fields = ('schema_name', 'business_name')
    inlines = [DomainInline]


@admin.register(Store)
class StoreAdmin(admin.ModelAdmin):
    list_display = (
        'business_name',
        'user',
        'tenant',
    )