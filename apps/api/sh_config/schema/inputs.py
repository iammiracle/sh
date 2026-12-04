"""
Sh config inputs
"""
import graphene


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
