from django.db.models import TextChoices
from django.utils.translation import gettext_lazy as _


class ShippingChoice(TextChoices):

    FREE_SHIPPING = 'free', _('Free')
    FLAT_RATE = 'flat_rate', _('Flat Rate')
    PICK_UP = 'pick_up', _('Pick Up')
    # BASED_ON_CONDITIONS = 'based_on_conditions', _('Based on Conditions')
