"""
Payment constants
"""
from enum import Enum

from django.db.models import TextChoices
from django.utils.translation import gettext_lazy as _


class TransactionStatus(TextChoices):
    PENDING = 'pending', _('Pending')
    SUCCESS = 'success', _('Success')
    FAILURE = 'failure', _('Failure')

class PaymentType(TextChoices):
    CARD = 'card'
    M_PESA = 'm_pesa'
    GOOGLE_PAY = 'google_pay'
    APPLE_PAY = 'apple_pay'
    UUSD = 'ussd'
    MOBILE_MONEY = 'mobile_money'
    ACH = 'ach'
