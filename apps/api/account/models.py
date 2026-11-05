"""
User models
"""
import uuid as uuid_generator

from django.conf.global_settings import LANGUAGES
from django.contrib.auth.models import (
    AbstractUser,
)
from django.db import models
from django.db.models import Value
from django.forms.models import model_to_dict
from django.utils.translation import ugettext_lazy as _
from django_countries.fields import Country, CountryField
from phonenumber_field.modelfields import PhoneNumber, PhoneNumberField

from account.constants import UserType, AddressType
from account.managers import (
    CustomUserManager,
    ClientAccountManager,
    CustomerAccountManager,
    StaffAccountManager,
)
from account.validators import phone_regex, validate_possible_number
from common.constants import Timezones


class PossiblePhoneNumberField(PhoneNumberField):
    """Less strict field for phone numbers written to database."""

    default_validators = [validate_possible_number]


class AddressQueryset(models.QuerySet):
    def annotate_default(self, user):
        # Set default shipping/billing address pk to None
        # if default shipping/billing address doesn't exist
        default_shipping_address_pk, default_billing_address_pk = None, None
        if user.default_shipping_address:
            default_shipping_address_pk = user.default_shipping_address.pk
        if user.default_billing_address:
            default_billing_address_pk = user.default_billing_address.pk

        return user.addresses.annotate(
            user_default_shipping_address_pk=Value(
                default_shipping_address_pk, models.IntegerField()
            ),
            user_default_billing_address_pk=Value(
                default_billing_address_pk, models.IntegerField()
            ),
        )


class User(AbstractUser):
    """
    User model
    """

    username = None
    email = models.EmailField(_('email address'), unique=True)
    phone_number = models.CharField(
        _('phone number'),
        validators=[phone_regex],
        max_length=17,
        unique=True,
        null=True,
        blank=True,
    )
    user_type = models.CharField(
        _('user type'),
        max_length=8,
        choices=UserType.choices,
        null=True,
        blank=True,
    )
    phone_verified = models.BooleanField(_('phone verified'), default=False)
    email_verified = models.BooleanField(_('email verified'), default=False)
    last_jwt_iat = models.DateTimeField(null=True, blank=True)
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    timezone = models.CharField(
        _('timezone'),
        max_length=32,
        choices=Timezones.choices,
        null=True,
        blank=True,
    )
    date_format = models.CharField(
        _('date format'), max_length=20, null=True, blank=True
    )
    nin = models.CharField(_('NIN'), max_length=15, null=True, blank=True)
    language = models.CharField(
        _('language'), max_length=10, choices=LANGUAGES, null=True, blank=True
    )
    notes = models.TextField(_('notes'), null=True, blank=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    objects = CustomUserManager()

    class Meta:
        verbose_name = _('user')
        verbose_name_plural = _('users')

    def __str__(self):
        return self.email


class StaffAccount(User):
    """
    Staff user or superuser
    """

    objects = StaffAccountManager()

    class Meta:
        proxy = True
        verbose_name = _('staff account')
        verbose_name_plural = _('staff account')


class ClientAccount(User):
    """
    Client user just for public
    """

    objects = ClientAccountManager()

    class Meta:
        proxy = True
        verbose_name = _('client account')
        verbose_name_plural = _('clients accounts')


class CustomerAccount(User):
    """
    Customer user just for tenant
    """

    objects = CustomerAccountManager()

    class Meta:
        proxy = True
        verbose_name = _('customer account')
        verbose_name_plural = _('customers accounts')


class Customer(models.Model):
    """
    Customer model
    This is for any user that do an order but he/she doesn't register in site
    """

    user = models.OneToOneField(
        User, on_delete=models.CASCADE, null=True, blank=True , related_name="customer" 
    )
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    email = models.EmailField(_('email address'), unique=False)
    first_name = models.CharField(_('first name'), max_length=150, blank=True)
    last_name = models.CharField(_('last name'), max_length=150, blank=True)
    phone_number = models.CharField(
        _('phone number'),
        validators=[phone_regex],
        max_length=17,
        null=True,
        blank=True,
    )
    notes = models.TextField(_('notes'), null=True, blank=True)
    created_at = models.DateTimeField(_('created at'), auto_now_add=True)

    class Meta:
        verbose_name = _('customer')
        verbose_name_plural = _('customers')

    def __str__(self):
        return self.email


class Address(models.Model):
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        verbose_name=_('user'),
        null=True,
        blank=True,
    )
    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE,
        verbose_name=_('customer'),
        null=True,
        blank=True,
    )
    street_address = models.CharField(max_length=256, blank=True)
    city = models.CharField(max_length=256, blank=True)
    postal_code = models.CharField(max_length=20, blank=True)
    country = CountryField()
    country_area = models.CharField(max_length=128, blank=True)
    phone = PossiblePhoneNumberField(blank=True, default="", db_index=True)
    state = models.CharField(_('state'), max_length=256, null=True, blank=True)
    address_type = models.CharField(
        _('address type'),
        max_length=20,
        choices=AddressType.choices,
        null=True,
        blank=True,
    )
    address_line = models.TextField(_('address line'), null=True, blank=True)
    objects = models.Manager.from_queryset(AddressQueryset)()

    class Meta:
        verbose_name = _('address')
        verbose_name_plural = _('addresses')
        ordering = ('id',)

    @property
    def full_name(self):
        return self.user.get_full_name()

    def __str__(self):
        return f'{self.street_address} ({self.user})'

    def __eq__(self, other):
        return (
            self.as_data() == other.as_data()
            if isinstance(other, Address)
            else False
        )

    __hash__ = models.Model.__hash__

    def as_data(self):
        """Return the address as a dict suitable for passing as kwargs.
        Result does not contain the primary key or an associated user.
        """
        data = model_to_dict(self, exclude=["id", "user"])
        if isinstance(data["country"], Country):
            data["country"] = data["country"].code
        if isinstance(data["phone"], PhoneNumber):
            data["phone"] = data["phone"].as_e164
        return data

    def get_copy(self):
        """Return a new instance of the same address."""
        return Address.objects.create(**self.as_data())
