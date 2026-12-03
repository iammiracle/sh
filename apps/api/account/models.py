"""
Global User models (SHARED_APPS — public schema only).

Store-scoped Customer and Address models live in customer.models (TENANT_APPS).
"""
import uuid as uuid_generator
from typing import Any

from django.conf.global_settings import LANGUAGES
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.translation import gettext_lazy as _

from account.constants import UserType
from account.managers import (
    ClientAccountManager,
    CustomerAccountManager,
    CustomUserManager,
    StaffAccountManager,
)
from account.validators import phone_regex
from common.constants import Timezones


class User(AbstractUser):
    """
    Global SellHustle identity. A single User can own/manage one or more Stores
    (via tenant.StoreMembership) and also shop as a Customer on any Store.
    """

    # AbstractUser assumes a `username` login field; this project uses email.
    username: Any = None
    email = models.EmailField(_("email address"), unique=True)
    phone_number = models.CharField(
        _("phone number"),
        validators=[phone_regex],
        max_length=17,
        unique=True,
        null=True,
        blank=True,
    )
    user_type = models.CharField(
        _("user type"),
        max_length=8,
        choices=UserType.choices,
        null=True,
        blank=True,
    )
    phone_verified = models.BooleanField(_("phone verified"), default=False)
    email_verified = models.BooleanField(_("email verified"), default=False)
    last_jwt_iat = models.DateTimeField(null=True, blank=True)
    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    timezone = models.CharField(
        _("timezone"),
        max_length=32,
        choices=Timezones.choices,
        null=True,
        blank=True,
    )
    date_format = models.CharField(
        _("date format"), max_length=20, null=True, blank=True
    )
    nin = models.CharField(_("NIN"), max_length=15, null=True, blank=True)
    language = models.CharField(
        _("language"), max_length=10, choices=LANGUAGES, null=True, blank=True
    )
    notes = models.TextField(_("notes"), null=True, blank=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    # The manager is custom (email-based), so it does not match the stub type
    # for AbstractUser's default UserManager.
    objects: Any = CustomUserManager()

    class Meta:
        verbose_name = _("user")
        verbose_name_plural = _("users")

    def __str__(self) -> str:
        return self.email


class StaffAccount(User):
    """Platform staff or superuser."""

    objects = StaffAccountManager()

    class Meta:
        proxy = True
        verbose_name = _("staff account")
        verbose_name_plural = _("staff accounts")


class ClientAccount(User):
    """Merchant account proxy."""

    objects = ClientAccountManager()

    class Meta:
        proxy = True
        verbose_name = _("merchant account")
        verbose_name_plural = _("merchant accounts")


class CustomerAccount(User):
    """Shopper account proxy."""

    objects = CustomerAccountManager()

    class Meta:
        proxy = True
        verbose_name = _("customer account")
        verbose_name_plural = _("customer accounts")
