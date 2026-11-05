"""
Account utils
"""
from django.contrib.auth.tokens import (
    default_token_generator as reset_password_token_generator,
)
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode
from django_tenants.utils import tenant_context

from account.models import User
from common.tokens import email_confirmation_token_generator
from shbackend.settings import DEFAULT_AUTH_URL
from account.constants import UserType


def get_base_url(user: User,info) -> str:
    return DEFAULT_AUTH_URL if user.user_type == UserType.CLIENT else \
        info.context.build_absolute_uri().rstrip("graphql/")

def create_confirm_email_link(user: User,info) -> str:
    base_url = get_base_url(user, info)
    uuid = urlsafe_base64_encode(force_bytes(user.pk))
    token = email_confirmation_token_generator.make_token(user)
    return f"{base_url}/{'/'.join(['email/verification', uuid, token])}"


def create_reset_password_link(user: User,info) -> str:
    base_url = get_base_url(user, info)
    uuid = urlsafe_base64_encode(force_bytes(user.pk))
    token = reset_password_token_generator.make_token(user)
    return f"{base_url}/{'/'.join(['password/reset', uuid, token])}"


def set_new_password_in_all_tenants(
    user: User, new_password: str, exclude_schema_name: str = None
) -> None:
    user_id = user.id
    for tenant in user.tenants.all().exclude(schema_name=exclude_schema_name):
        with tenant_context(tenant):
            try:
                user = User.objects.get(id=user_id)
                user.set_password(new_password)
                user.save()
            except User.DoesNotExist:
                pass
