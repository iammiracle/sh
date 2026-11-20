"""
Customer domain constants.
"""
from django.db.models import TextChoices
from django.utils.translation import gettext_lazy as _


class AddressType(TextChoices):
    BILLING = "billing", _("billing")
    SHIPPING = "shipping", _("shipping")
