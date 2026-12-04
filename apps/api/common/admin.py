"""
Common admin mixins
"""
from tenant.utils import in_public


class HideInTenantMixin:
    """
    Mixin class to hide admin in tenant
    """

    def has_add_permission(self, request):
        return (
            in_public()
            and "add" in self.model._meta.default_permissions
            and super().has_add_permission(request)
        )

    def has_change_permission(self, request, obj=None):
        return (
            in_public()
            and "change" in self.model._meta.default_permissions
            and super().has_change_permission(request, obj)
        )

    def has_delete_permission(self, request, obj=None):
        return (
            in_public()
            and "delete" in self.model._meta.default_permissions
            and super().has_delete_permission(request, obj)
        )

    def has_view_permission(self, request, obj=None):
        return (
            in_public()
            and "view" in self.model._meta.default_permissions
            and super().has_view_permission(request, obj)
        )

    def has_module_permission(self, request):
        return in_public() and super().has_module_permission(request)


class HideInPublicMixin:
    """
    Mixin class to hide admin in public
    """

    def has_add_permission(self, request):
        return (
            not in_public()
            and "add" in self.model._meta.default_permissions
            and super().has_add_permission(request)
        )

    def has_change_permission(self, request, obj=None):
        return (
            not in_public()
            and "change" in self.model._meta.default_permissions
            and super().has_change_permission(request, obj)
        )

    def has_delete_permission(self, request, obj=None):
        return (
            not in_public()
            and "delete" in self.model._meta.default_permissions
            and super().has_delete_permission(request, obj)
        )

    def has_view_permission(self, request, obj=None):
        return (
            not in_public()
            and "view" in self.model._meta.default_permissions
            and super().has_view_permission(request, obj)
        )

    def has_module_permission(self, request):
        return not in_public() and super().has_module_permission(request)
