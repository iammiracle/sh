"""
SEO inputs
"""
import graphene

from django.utils.translation import gettext_lazy as _


class SEOInput(graphene.InputObjectType):
    """
    Seo Input
    """

    seo_title = graphene.String(description=_('Seo title'))
    seo_description = graphene.String(description=_('Seo description'))
