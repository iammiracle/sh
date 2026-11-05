"""
User admin
"""
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils.translation import gettext_lazy as _

from account.models import (
    ClientAccount,
    CustomerAccount,
    StaffAccount,
    Address,
    Customer,
)
from common.admin import HideInPublicMixin
from common.tenant_collector import (
    get_deleted_objects,
    tenant_delete_queryset,
    delete_tenant_instance,
)


class CustomUserAdmin(UserAdmin):
    """
    User admin
    """

    readonly_fields = [
        'date_joined',
    ]
    ordering = ['-date_joined']
    list_display = [
        'email',
        'first_name',
        'last_name',
    ]
    list_filter = ('is_active', 'is_staff')
    search_fields = (
        'first_name',
        'last_name',
        'email',
    )
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        (
            _('Personal info'),
            {'fields': ('first_name', 'last_name', 'phone_number')},
        ),
        (_('Verifications'), {'fields': ('phone_verified', 'email_verified')}),
        (
            _('Permissions'),
            {
                'fields': (
                    'is_active',
                    'is_staff',
                    'is_superuser',
                    'groups',
                    'user_permissions',
                ),
            },
        ),
        (_('Important dates'), {'fields': ('last_login', 'date_joined')}),
    )


class AddressInline(admin.StackedInline):
    """
    Address Inline
    """

    model = Address
    extra = 0


@admin.register(ClientAccount)
class ClientAdmin(CustomUserAdmin):
    """
    Client admin
    """

    def get_deleted_objects(self, objs, request):
        """
        Override method to use custom classes to avoid error on tenants
        """
        return get_deleted_objects(objs, request, self.admin_site)

    def delete_queryset(self, request, queryset):
        """
        Override method to use custom classes to avoid error on tenants
        """
        queryset.custom_tenant_delete = tenant_delete_queryset.__get__(queryset)
        queryset.custom_tenant_delete()

    def delete_model(self, request, obj):
        """
        Override method to use custom classes to avoid error on tenants
        """
        obj.custom_tenant_delete_instance = delete_tenant_instance.__get__(obj)
        obj.custom_tenant_delete_instance()


@admin.register(CustomerAccount)
class CustomerAdmin(HideInPublicMixin, CustomUserAdmin):
    """
    Customer admin
    """

    inlines = (AddressInline,)


@admin.register(StaffAccount)
class StaffAdmin(CustomUserAdmin):
    """
    Staff admin
    """

    ...


@admin.register(Customer)
class CustomerAdmin(HideInPublicMixin, admin.ModelAdmin):
    ...
