"""
Store (tenant), Domain, and StoreMembership models.

In SellHustle, each Store corresponds to one PostgreSQL schema (via django-tenants).
A User becomes a Merchant by holding a StoreMembership (OWNER, ADMIN, or STAFF)
on one or more Stores.
"""
import re
import uuid as uuid_generator

from django.conf import settings
from django.contrib import admin
from django.contrib.postgres.fields import ArrayField
from django.db import models
from django.utils.translation import gettext_lazy as _
from django_countries.fields import CountryField
from django_tenants.models import DomainMixin, TenantMixin

from account.models import User
from account.validators import phone_regex
from common.constants import Timezones


class Store(TenantMixin):
    """
    A merchant's store. Inherits TenantMixin so each store owns an isolated
    PostgreSQL schema for its products, orders, payments, and customers.
    """

    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    name = models.CharField(_("store name"), max_length=255, null=True, blank=True)
    owner = models.ForeignKey(
        User,
        on_delete=models.PROTECT,
        verbose_name=_("owner"),
        null=True,
        blank=True,
        related_name="owned_stores",
    )
    is_active = models.BooleanField(_("is active"), default=True, blank=True)
    created_on = models.DateField(_("created on"), auto_now_add=True)

    # Contact & location
    business_email = models.EmailField(
        _("business email"), unique=True, null=True, blank=True
    )
    phone_number = models.CharField(
        _("phone number"),
        validators=[phone_regex],
        max_length=17,
        unique=True,
        null=True,
        blank=True,
    )
    address = models.TextField(_("address"), null=True, blank=True)
    country = CountryField(_("country"), null=True, blank=True)
    city = models.CharField(_("city"), max_length=256, null=True, blank=True)
    state = models.CharField(_("state"), max_length=256, null=True, blank=True)
    street = models.TextField(_("street"), null=True, blank=True)
    postal_zip_code = models.CharField(
        _("postal / zip code"), max_length=12, null=True, blank=True
    )

    # Branding & storefront appearance
    imagekit_logo_url = models.URLField(max_length=500, blank=True)
    imagekit_favicon_url = models.URLField(max_length=500, blank=True)
    homepage_banner_imagekit_url = models.URLField(max_length=500, blank=True)
    brand_color = models.CharField(max_length=55, null=True, blank=True)
    homepage_texts = ArrayField(
        models.CharField(max_length=50, blank=True), null=True, blank=True
    )
    opening_hour = models.TimeField(null=True, blank=True)
    closing_hour = models.TimeField(null=True, blank=True)

    # Social links
    twitter_url = models.CharField(max_length=255, null=True, blank=True)
    linkedin_url = models.CharField(max_length=255, null=True, blank=True)
    facebook_url = models.CharField(max_length=255, null=True, blank=True)
    instagram_url = models.CharField(max_length=255, null=True, blank=True)
    whatsapp_url = models.CharField(max_length=255, null=True, blank=True)
    tiktok_url = models.CharField(max_length=255, null=True, blank=True)
    youtube_url = models.CharField(max_length=255, null=True, blank=True)

    # Regional, units & legal settings
    date_format = models.CharField(
        _("date format"), max_length=20, null=True, blank=True
    )
    timezone = models.CharField(
        _("timezone"),
        max_length=32,
        choices=Timezones.choices,
        null=True,
        blank=True,
    )
    store_currency = models.CharField(
        _("store currency"),
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH,
        null=True,
        blank=True,
    )
    unit_system = models.CharField(
        _("unit system"), max_length=25, null=True, blank=True
    )
    default_weight_unit = models.CharField(
        _("default weight unit"), max_length=25, null=True, blank=True
    )
    tin_vat = models.CharField(
        _("TIN / VAT"), max_length=15, null=True, blank=True
    )
    cac_number = models.CharField(
        _("CAC Number"), max_length=20, null=True, blank=True
    )

    # Never drop a tenant schema automatically on ORM delete; require explicit
    # owner-confirmed archival/drop workflows to prevent accidental data loss.
    auto_drop_schema = False

    class Meta:
        verbose_name = _("store")
        verbose_name_plural = _("stores")

    def __str__(self) -> str:
        return self.name or self.schema_name

    def has_member(self, user: User) -> bool:
        if not user or not user.is_authenticated:
            return False
        if self.owner_id == user.id:
            return True
        return self.memberships.filter(user=user).exists()

    def is_owner(self, user: User) -> bool:
        if not user or not user.is_authenticated:
            return False
        if self.owner_id == user.id:
            return True
        return self.memberships.filter(
            user=user, role=StoreMembership.Role.OWNER
        ).exists()

    @admin.display(description=_("Admin link"))
    def get_admin_link(self) -> str:
        domain = self.get_primary_domain()
        return f"{domain.url}/admin/" if domain else ""


class StoreMembership(models.Model):
    """
    Associates a User with a Store under a merchant role (OWNER, ADMIN, STAFF).
    """

    class Role(models.TextChoices):
        OWNER = "owner", _("Owner")
        ADMIN = "admin", _("Admin")
        STAFF = "staff", _("Staff")

    store = models.ForeignKey(
        Store,
        on_delete=models.CASCADE,
        related_name="memberships",
        verbose_name=_("store"),
    )
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="store_memberships",
        verbose_name=_("user"),
    )
    role = models.CharField(
        _("role"),
        max_length=16,
        choices=Role.choices,
        default=Role.STAFF,
    )
    created_at = models.DateTimeField(_("created at"), auto_now_add=True)

    class Meta:
        verbose_name = _("store membership")
        verbose_name_plural = _("store memberships")
        constraints = [
            models.UniqueConstraint(
                fields=["store", "user"], name="unique_store_membership"
            )
        ]

    def __str__(self) -> str:
        return f"{self.user} ({self.role}) @ {self.store}"


class Domain(DomainMixin):
    """
    Hostname mapped to a Store (e.g. acme.sellhustle.com).
    """

    @property
    def url(self) -> str:
        domain = self.domain

        # Append port in local development when DOMAIN includes one (e.g. localhost:8000)
        regex_port = r"^.*(:\d+).*$"
        if port := re.search(regex_port, settings.DOMAIN):
            domain += port.group(1)

        return f"{settings.PROTOCOL}://{domain}"
