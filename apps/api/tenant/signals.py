"""
Tenant signals
"""
import json

from django.core import serializers
from django.dispatch import receiver
from django_tenants.models import TenantMixin
from django_tenants.signals import post_schema_sync
from django_tenants.utils import (
    get_public_schema_name,
    tenant_context,
    schema_context,
)

from account.models import User


@receiver(post_schema_sync, sender=TenantMixin)
def on_create_tenant(sender, **kwargs):
    """
    Create superusers and client user
    :param sender: sender
    :param kwargs: kwargs
    :return: None
    """
    tenant = kwargs['tenant']
    if tenant.schema_name == get_public_schema_name():
        return
    with schema_context(get_public_schema_name()):
        superuser_id = User.objects.filter(is_superuser=True).first().id
        users_data = serializers.serialize(
            'json', User.objects.filter(id__in=[superuser_id, tenant.user.id])
        )

    with tenant_context(tenant):
        users = []
        for user_obj in json.loads(users_data):
            fields = user_obj['fields']
            fields.pop('groups')
            fields.pop('user_permissions')
            users.append(User(**fields))
        User.objects.bulk_create(users)
