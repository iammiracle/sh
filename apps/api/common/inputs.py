"""
Common inputs
"""
import graphene


class MeasurementInput(graphene.InputObjectType):
    """
    Measurement input
    """

    value = graphene.Float(required=True)
    unit = graphene.String(required=True)
