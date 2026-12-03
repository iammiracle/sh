from typing import Any, Iterable

from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _


class ChoicesValidator:
    """
    Choices Validator

    Class to validate if input choices is in enum options
    """

    def __init__(self, choices_enum: Iterable[Any]):
        self.error_message = _('Invalid choices')
        self.values = [choice[0] for choice in choices_enum]

    def __call__(self, value):

        if value not in self.values:

            raise ValidationError(self.error_message)
