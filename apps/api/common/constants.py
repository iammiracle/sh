import pytz

from django.db import models
from django_countries import countries


Timezones = models.TextChoices('Timezones', pytz.all_timezones)

countries_enum = ((country.code, country.name) for country in countries)
