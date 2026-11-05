"""
Tenant validators

"""
from django.core.validators import RegexValidator
from django.utils.translation import gettext_lazy as _


sub_domain = RegexValidator(
    regex=r'^(?!-)[A-Za-z0-9-]{1,63}$',
    message=_('Subdomain only allow letter from a to z and numbers from 1 to 9'),
)
