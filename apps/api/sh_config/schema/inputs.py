"""
Sh config inputs
"""
import graphene

from django.utils.translation import gettext_lazy as _


class ModelWithMetadataInput(graphene.InputObjectType):
    """
    Model With Metadata Input
    """

    private_metadata = graphene.JSONString()
    metadata = graphene.JSONString()


class SortableInput(graphene.InputObjectType):
    """
    Sortable input
    """
    sort_order = graphene.Int()
