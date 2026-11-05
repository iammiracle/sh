"""
Account validators
"""
from django.core.exceptions import ValidationError
from django.core.validators import RegexValidator
from django.utils.translation import gettext_lazy as _
from phonenumber_field.phonenumber import to_python
from phonenumbers import is_possible_number

phone_regex = RegexValidator(
    regex=r'^\+?\d{7,15}$',
    message=_(
        'The phone number must correspond '
        'to the format +49187625375 or 0187625375.'
    ),
)


def validate_possible_number(phone, country=None):
    phone_number = to_python(phone, country)
    if (
        phone_number
        and not is_possible_number(phone_number)
        or not phone_number.is_valid()
    ):
        raise ValidationError("The phone number entered is not valid.")
    return phone_number
