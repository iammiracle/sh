"""
Tenant model
"""
import re
import uuid as uuid_generator

from django.conf import settings
from django.contrib import admin
from django.db import models
from django_countries.fields import CountryField
from django_tenants.models import TenantMixin, DomainMixin
from django.utils.translation import gettext_lazy as _
from django.contrib.postgres.fields import ArrayField
import uuid as uuid_generator

from account.models import User
from account.validators import phone_regex
from common.constants import Timezones


class Tenant(TenantMixin):
    """
    Tenant model
    """

    business_name = models.CharField(max_length=255, null=True, blank=True)
    is_active = models.BooleanField(_('is active'), default=True, blank=True)
    created_on = models.DateField(_('created on'), auto_now_add=True)
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        verbose_name=_('user'),
        null=True,
        blank=True,
        related_name='tenants',
    )
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    auto_drop_schema = True

    class Meta:
        verbose_name = _('tenant')
        verbose_name_plural = _('tenants')

    @admin.display(description=_('Admin link'))
    def get_admin_link(self) -> str:
        """
        Get admin link
        Returns: Admin link

        """
        return f'{self.get_primary_domain().url}/admin/'


class Domain(DomainMixin):
    """
    Domain model
    """

    @property
    def url(self) -> str:
        """
        Get url from tenant
        Returns: domain url

        """
        domain = self.domain

        # Check if we have ports only for dev
        regex_port = r'^.*(:\d+).*$'
        if port := re.search(regex_port, settings.DOMAIN):
            domain += port.group(1)

        return f'{settings.PROTOCOL}://{domain}'


class Store(models.Model):

    """store"""
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    business_name = models.CharField(max_length=255, null=True, blank=True)
    address = models.TextField(_('address'), null=True, blank=True)
    business_email = models.EmailField(_('business email'), unique=True, null=True, blank=True)
    default_weight_unit = models.CharField(_('default weight unit'), max_length=25, null=True, blank=True)
    imagekit_logo_url = models.URLField(max_length=500, blank=True)
    imagekit_favicon_url = models.URLField(max_length=500, blank=True)
    tenant = models.ForeignKey(Tenant, on_delete=models.CASCADE, null=False, blank=False)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=False, blank=True, related_name='store')
    twitter_url = models.CharField(max_length=255, null=True, blank=True)
    linkedIn_url = models.CharField(max_length=255, null=True, blank=True)
    facebook_url = models.CharField(max_length=255, null=True, blank=True)
    instagram_url = models.CharField(max_length=255, null=True, blank=True)
    whatsapp_url = models.CharField(max_length=255, null=True, blank=True)
    tiktok_url = models.CharField(max_length=255, null=True, blank=True)
    youtube_url = models.CharField(max_length=255, null=True, blank=True)
    opening_hour = models.TimeField(null=True, blank=True)
    closing_hour = models.TimeField(null=True, blank=True)
    homepage_banner_imagekit_url =  models.URLField(max_length=500, blank=True)
    brand_color = models.CharField(max_length=55, null=True, blank=True)
    homepage_texts = ArrayField(models.CharField(max_length=50, blank=True), null=True, blank=True)
    country = CountryField(_('country'), null=True, blank=True)
    city = models.CharField(_('city'), max_length=256, null=True, blank=True)
    state = models.CharField(_('state'), max_length=256, null=True, blank=True)
    street = models.TextField(_('street'), null=True, blank=True)
    postal_zip_code = models.CharField(_('postal / zip code '), max_length=12, null=True, blank=True)
    date_format = models.CharField(
        _('date format'), max_length=20, null=True, blank=True
    )
    timezone = models.CharField(_('timezone'), max_length=32, choices=Timezones.choices, null=True, blank=True)
    store_currency = models.CharField(
        _('store currency'),
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH,
        null=True,
        blank=True,
    )
    unit_system = models.CharField(
        _('unit system'), max_length=25, null=True, blank=True
    )
    tin_vat = models.CharField(
        _('TIN / VAT'), max_length=15, null=True, blank=True
    )
    cac_number = models.CharField(
        _('CAC Number'), max_length=20, null=True, blank=True
    )
    phone_number = models.CharField(_('phone number'), validators=[phone_regex], max_length=17, unique=True, null=True,
        blank=True)

    