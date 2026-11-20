"""
Global User admin (public schema).
Store-scoped Customer and Address admin live in customer/admin.py.
"""
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils.translation import gettext_lazy as _

from account.models import (
    ClientAccount,
    CustomerAccount,
    StaffAccount,
)
from common.tenant_collector import (
    delete_tenant_instance,
    get_deleted_objects,
    tenant_delete_queryset,
)


class CustomUserAdmin(UserAdmin):
    readonly_fields = ["date_joined"]
    ordering = ["-date_joined"]
    list_display = ["email", "first_name", "last_name"]
    list_filter = ("is_active", "is_staff")
    search_fields = ("first_name", "last_name", "email")
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (
            _("Personal info"),
            {"fields": ("first_name", "last_name", "phone_number")},
        ),
        (_("Verifications"), {"fields": ("phone_verified", "email_verified")}),
        (
            _("Permissions"),
            {
                "fields": (
                    "is_active",
                    "is_staff",
                    "is_superuser",
                    "groups",
                    "user_permissions",
                ),
            },
        ),
        (_("Important dates"), {"fields": ("last_login", "date_joined")}),
    )


@admin.register(ClientAccount)
class ClientAdmin(CustomUserAdmin):
    def get_deleted_objects(self, objs, request):
        return get_deleted_objects(objs, request, self.admin_site)

    def delete_queryset(self, request, queryset):
        queryset.custom_tenant_delete = tenant_delete_queryset.__get__(queryset)
        queryset.custom_tenant_delete()

    def delete_model(self, request, obj):
        obj.custom_tenant_delete_instance = delete_tenant_instance.__get__(obj)
        obj.custom_tenant_delete_instance()


@admin.register(CustomerAccount)
class CustomerAdmin(CustomUserAdmin):
    pass


@admin.register(StaffAccount)
class StaffAdmin(CustomUserAdmin):
    pass
