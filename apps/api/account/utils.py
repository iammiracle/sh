"""
Account utility helpers.
"""
from django.contrib.auth.tokens import (
    default_token_generator as reset_password_token_generator,
)
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode

from account.constants import UserType
from account.models import User
from common.tokens import email_confirmation_token_generator
from shbackend.settings import DEFAULT_AUTH_URL


def get_base_url(user: User, info) -> str:
    if user.user_type == UserType.CLIENT:
        return str(DEFAULT_AUTH_URL)
    # The storefront origin, without the /graphql/ path. Build from the root
    # instead of stripping characters, which could truncate the hostname.
    return info.context.build_absolute_uri("/").rstrip("/")


def create_confirm_email_link(user: User, info) -> str:
    base_url = get_base_url(user, info)
    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = email_confirmation_token_generator.make_token(user)
    return f"{base_url}/verify-email#uid={uid}&token={token}"


def create_reset_password_link(user: User, info) -> str:
    base_url = get_base_url(user, info)
    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = reset_password_token_generator.make_token(user)
    return f"{base_url}/reset-password#uid={uid}&token={token}"
