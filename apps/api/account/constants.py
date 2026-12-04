"""
User constants
"""
from django.db.models import TextChoices
from django.utils.translation import gettext_lazy as _


class UserType(TextChoices):
    """
    User type
    """

    CLIENT = "client", _("client")
    CUSTOMER = "customer", _("customer")


class AddressType(TextChoices):
    """
    User type
    """

    BILLING = "billing", _("billing")
    SHIPPING = "shipping", _("shipping")
