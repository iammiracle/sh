"""
Product constants
"""
from django.db.models import TextChoices
from django.utils.translation import gettext_lazy as _


class ProductType(TextChoices):
    """
    Product type
    """

    DIGITAL = "digital", _("Digital")
    STORABLE = "storable", _("Storable")
    CONSUMABLE = "consumable", _("Consumable")
    SERVICE = "service", _("Service")


SLUG_FORMAT = r"[^a-zA-Z0-9\s]"
