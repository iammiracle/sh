"""
Store-scoped Customer and Address models (TENANT_APPS).

Each store's PostgreSQL schema owns its own Customer and Address tables.
Customer.user optionally links to the global public-schema account.User
(null for guest checkouts).
"""
import uuid as uuid_generator

from django.conf import settings
from django.db import models
from django.db.models import Value
from django.forms.models import model_to_dict
from django.utils.translation import gettext_lazy as _
from django_countries.fields import Country, CountryField
from phonenumber_field.modelfields import PhoneNumber, PhoneNumberField

from account.validators import phone_regex, validate_possible_number
from customer.constants import AddressType


class PossiblePhoneNumberField(PhoneNumberField):
    """Less strict field for phone numbers written to database."""

    default_validators = [validate_possible_number]


class AddressQueryset(models.QuerySet):
    def annotate_default(self, user):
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


class Customer(models.Model):
    """
    A store's customer record. Supports both guest checkout (user=None) and
    authenticated shoppers linked to a global public-schema User.
    """

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="customer",
    )
    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    email = models.EmailField(_("email address"), unique=False)
    first_name = models.CharField(_("first name"), max_length=150, blank=True)
    last_name = models.CharField(_("last name"), max_length=150, blank=True)
    phone_number = models.CharField(
        _("phone number"),
        validators=[phone_regex],
        max_length=17,
        null=True,
        blank=True,
    )
    notes = models.TextField(_("notes"), null=True, blank=True)
    created_at = models.DateTimeField(_("created at"), auto_now_add=True)

    class Meta:
        verbose_name = _("customer")
        verbose_name_plural = _("customers")

    def __str__(self) -> str:
        return self.email


class Address(models.Model):
    """Store-scoped billing or shipping address."""

    uuid = models.UUIDField(
        default=uuid_generator.uuid4, editable=False, unique=True
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        verbose_name=_("user"),
        null=True,
        blank=True,
    )
    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE,
        verbose_name=_("customer"),
        null=True,
        blank=True,
    )
    street_address = models.CharField(max_length=256, blank=True)
    city = models.CharField(max_length=256, blank=True)
    postal_code = models.CharField(max_length=20, blank=True)
    country = CountryField()
    country_area = models.CharField(max_length=128, blank=True)
    phone = PossiblePhoneNumberField(blank=True, default="", db_index=True)
    state = models.CharField(_("state"), max_length=256, null=True, blank=True)
    address_type = models.CharField(
        _("address type"),
        max_length=20,
        choices=AddressType.choices,
        null=True,
        blank=True,
    )
    address_line = models.TextField(_("address line"), null=True, blank=True)

    objects = models.Manager.from_queryset(AddressQueryset)()

    class Meta:
        verbose_name = _("address")
        verbose_name_plural = _("addresses")
        ordering = ("id",)

    @property
    def full_name(self) -> str:
        if self.user:
            return self.user.get_full_name()
        if self.customer:
            return f"{self.customer.first_name} {self.customer.last_name}".strip()
        return ""

    def __str__(self) -> str:
        owner = self.user or self.customer
        return f"{self.street_address} ({owner})"

    def __eq__(self, other) -> bool:
        return (
            self.as_data() == other.as_data()
            if isinstance(other, Address)
            else False
        )

    __hash__ = models.Model.__hash__

    def as_data(self) -> dict:
        data = model_to_dict(self, exclude=["id", "user"])
        if isinstance(data["country"], Country):
            data["country"] = data["country"].code
        if isinstance(data["phone"], PhoneNumber):
            data["phone"] = data["phone"].as_e164
        return data

    def get_copy(self):
        return Address.objects.create(**self.as_data())
