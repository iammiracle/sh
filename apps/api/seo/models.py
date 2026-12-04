"""
SEO models
"""
from django.core.validators import MaxLengthValidator
from django.db import models
from django.utils.translation import gettext_lazy as _


class SEO(models.Model):
    """
    SEO model
    """

    seo_title = models.CharField(
        _("seo title"),
        max_length=70,
        blank=True,
        null=True,
        validators=[MaxLengthValidator(70)],
    )
    seo_description = models.CharField(
        _("seo description"),
        max_length=300,
        blank=True,
        null=True,
        validators=[MaxLengthValidator(300)],
    )

    class Meta:
        abstract = True
