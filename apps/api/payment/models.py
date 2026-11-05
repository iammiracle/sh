from secrets import choice
import uuid as uuid_generator
import requests
import json

from decimal import Decimal
from operator import attrgetter
from django.conf import settings
from django.core.serializers.json import DjangoJSONEncoder
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.translation import gettext_lazy as _
from django_countries.fields import CountryField
from django.db.models import JSONField  # type: ignore
from prices import Money

from sh_config.models import ModelWithMetadata
from sh_config.taxes import zero_money
from payment import constants
from order.constants import OrderStatus
from django.utils import timezone


class Payment(ModelWithMetadata):
    """A model that represents a single payment.
    This might be a transactable payment information such as credit card
    details, gift card information or a customer's authorization to charge
    their account."""

    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
    modified_at = models.DateTimeField(auto_now=True)

    customer = models.ForeignKey(
        'account.Customer',
        models.CASCADE,
        related_name='customer_payments',
        null=True,
        blank=True,
    )
    
    total = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=Decimal('0.0'),
    )
    captured_amount = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=Decimal('0.0'),
    )
    currency = models.CharField(
        max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH
    )  # FIXME: add ISO4217 validator

    order = models.ForeignKey(
        'order.Order',
        related_name='payments',
        null=True,
        on_delete=models.PROTECT,
    )
    payment_method_type = models.CharField(max_length=256, blank=True, choices=constants.PaymentType.choices)

    extra_data = models.TextField(blank=True, default="")
    tx_ref = models.CharField(
        max_length=512, null=True, blank=True, db_index=True
    )
    charged_amount = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=Decimal('0.0'),
    )
    app_fee = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=Decimal('0.0'),
    )
    merchant_fee = models.DecimalField(
        max_digits=settings.DEFAULT_MAX_DIGITS,
        decimal_places=settings.DEFAULT_DECIMAL_PLACES,
        default=Decimal('0.0'),
    )
    status = models.CharField(
        max_length=25, 
        choices=constants.TransactionStatus.choices, 
        default=constants.TransactionStatus.PENDING
    )
    narration = models.CharField(max_length=255, null=True, blank=True)


    class Meta:
        ordering = ('id',)

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        order = self.order

        if self.status != constants.TransactionStatus.SUCCESS:
            return

        if order:
            order.status = OrderStatus.CONFIRMED
            order.updated_at = timezone.now()
            order.save()

class Payout(models.Model):
    account_number = models.CharField(max_length=255, null=True, blank=True)
    account_holder_name = models.CharField(max_length=255, null=True, blank=True)
    account_bank_code = models.CharField(max_length=255, null=True, blank=True)
    account_bank_name = models.CharField(max_length=255, null=True, blank=True)
    sub_account_code = models.CharField(max_length=255, null=True, blank=True) # will be updated based on response from flutterwave
    sub_account_id = models.CharField(max_length=255, null=True, blank=True) # will be updated based on response from flutterwave
    account_currency = models.CharField(max_length=settings.DEFAULT_CURRENCY_CODE_LENGTH, null=True, blank=True
    ) # defaulted to business currency, but can be changed
    account_country = CountryField(_('country'), null=True, blank=True)  # defaulted to business country, but can be changed
    is_primary = models.BooleanField(default=True, blank=True)


    # only one account number for a particular currency can be primary
    # e.g if i create two accounts, and they are both in Naira, only one can be primary,
    # I can create another account in USD, but only one can be primary in that category
    # name = models.CharField(max_length=50, unique=True)
    uuid = models.UUIDField(default=uuid_generator.uuid4, editable=False, unique=True)
    created_on = models.DateField(_('created on'), auto_now_add=True)

