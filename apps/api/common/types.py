"""
Common tupes
"""
from typing import Any

import graphene
from graphene_django.settings import graphene_settings
from graphene_django.utils import camelize


class UnitsEnum(graphene.Enum):
    CM = "cm"
    M = "m"
    KM = "km"
    FT = "ft"
    YD = "yd"
    INCH = "inch"
    SQ_CM = "sq_cm"
    SQ_M = "sq_m"
    SQ_KM = "sq_km"
    SQ_FT = "sq_ft"
    SQ_YD = "sq_yd"
    SQ_INCH = "sq_inch"
    CUBIC_MILLIMETER = "cubic_millimeter"
    CUBIC_CENTIMETER = "cubic_centimeter"
    CUBIC_DECIMETER = "cubic_decimeter"
    CUBIC_METER = "cubic_meter"
    LITER = "liter"
    CUBIC_FOOT = "cubic_foot"
    CUBIC_INCH = "cubic_inch"
    CUBIC_YARD = "cubic_yard"
    QT = "qt"
    PINT = "pint"
    FL_OZ = "fl_oz"
    ACRE_IN = "acre_in"
    ACRE_FT = "acre_ft"
    G = "g"
    LB = "lb"
    OZ = "oz"
    KG = "kg"
    TONNE = "tonne"

    @property
    def description(self):
        map_description = {
            str(UnitsEnum.CM): "Centimeter",
            str(UnitsEnum.M): "Meter",
            str(UnitsEnum.KM): "Kilometers",
            str(UnitsEnum.FT): "Feet",
            str(UnitsEnum.YD): "Yard",
            str(UnitsEnum.INCH): "Inch",
            str(UnitsEnum.SQ_CM): "Square centimeters",
            str(UnitsEnum.SQ_M): "Square meters",
            str(UnitsEnum.SQ_KM): "Square kilometers",
            str(UnitsEnum.SQ_FT): "Square feet",
            str(UnitsEnum.SQ_YD): "Square yards",
            str(UnitsEnum.SQ_INCH): "Square inches",
            str(UnitsEnum.CUBIC_MILLIMETER): "Cubic millimeter",
            str(UnitsEnum.CUBIC_CENTIMETER): "Cubic centimeter",
            str(UnitsEnum.CUBIC_DECIMETER): "Cubic decimeter",
            str(UnitsEnum.CUBIC_METER): "Cubic meter",
            str(UnitsEnum.LITER): "Liter",
            str(UnitsEnum.CUBIC_FOOT): "Cubic foot",
            str(UnitsEnum.CUBIC_INCH): "Cubic inch",
            str(UnitsEnum.CUBIC_YARD): "Cubic yard",
            str(UnitsEnum.QT): "Quart",
            str(UnitsEnum.PINT): "Pint",
            str(UnitsEnum.FL_OZ): "Fluid ounce",
            str(UnitsEnum.ACRE_IN): "Acre inch",
            str(UnitsEnum.ACRE_FT): "Acre feet",
            str(UnitsEnum.G): "Gram",
            str(UnitsEnum.LB): "Pound",
            str(UnitsEnum.OZ): "Ounce",
            str(UnitsEnum.KG): "kg",
            str(UnitsEnum.TONNE): "Tonne",
        }
        if str(self) in map_description.keys():
            return map_description[str(self)]
        return None


class MeasurementType(graphene.ObjectType):
    """
    Measurement input
    """

    measurement = graphene.Float()
    unit = graphene.Field(UnitsEnum)


class CustomErrorType(graphene.ObjectType):
    field = graphene.String(required=True)
    messages = graphene.String(required=True)

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, **kwargs)

    @classmethod
    def from_errors(cls, errors: Any) -> list["CustomErrorType"]:
        data: Any = (
            camelize(errors) if graphene_settings.CAMELCASE_ERRORS else errors
        )
        return [
            cls(field=key, messages= ','.join(str(v) for v in value) )
            for key, value in data.items()
        ]


class OptionType(graphene.ObjectType):
    label = graphene.String()
    value = graphene.String()


class DistanceUnitsEnum(graphene.Enum):
    CM = "cm"
    M = "m"
    KM = "km"
    FT = "ft"
    YD = "yd"
    INCH = "inch"

    @property
    def description(self):
        map_description = {
            str(UnitsEnum.CM): "Centimeter",
            str(UnitsEnum.M): "Meter",
            str(UnitsEnum.KM): "Kilometers",
            str(UnitsEnum.FT): "Feet",
            str(UnitsEnum.YD): "Yard",
            str(UnitsEnum.INCH): "Inch",
        }
        if str(self) in map_description.keys():
            return map_description[str(self)]
        return None


class AreaUnitsEnum(graphene.Enum):
    SQ_CM = "sq_cm"
    SQ_M = "sq_m"
    SQ_KM = "sq_km"
    SQ_FT = "sq_ft"
    SQ_YD = "sq_yd"
    SQ_INCH = "sq_inch"

    @property
    def description(self):
        map_description = {
            str(UnitsEnum.SQ_CM): "Square centimeters",
            str(UnitsEnum.SQ_M): "Square meters",
            str(UnitsEnum.SQ_KM): "Square kilometers",
            str(UnitsEnum.SQ_FT): "Square feet",
            str(UnitsEnum.SQ_YD): "Square yards",
            str(UnitsEnum.SQ_INCH): "Square inches",
        }
        if str(self) in map_description.keys():
            return map_description[str(self)]
        return None


class VolumeUnitsEnum(graphene.Enum):
    CUBIC_MILLIMETER = "cubic_millimeter"
    CUBIC_CENTIMETER = "cubic_centimeter"
    CUBIC_DECIMETER = "cubic_decimeter"
    CUBIC_METER = "cubic_meter"
    LITER = "liter"
    CUBIC_FOOT = "cubic_foot"
    CUBIC_INCH = "cubic_inch"
    CUBIC_YARD = "cubic_yard"
    QT = "qt"
    PINT = "pint"
    FL_OZ = "fl_oz"
    ACRE_IN = "acre_in"
    ACRE_FT = "acre_ft"

    @property
    def description(self):
        map_description = {
            str(UnitsEnum.CUBIC_MILLIMETER): "Cubic millimeter",
            str(UnitsEnum.CUBIC_CENTIMETER): "Cubic centimeter",
            str(UnitsEnum.CUBIC_DECIMETER): "Cubic decimeter",
            str(UnitsEnum.CUBIC_METER): "Cubic meter",
            str(UnitsEnum.LITER): "Liter",
            str(UnitsEnum.CUBIC_FOOT): "Cubic foot",
            str(UnitsEnum.CUBIC_INCH): "Cubic inch",
            str(UnitsEnum.CUBIC_YARD): "Cubic yard",
            str(UnitsEnum.QT): "Quart",
            str(UnitsEnum.PINT): "Pint",
            str(UnitsEnum.FL_OZ): "Fluid ounce",
            str(UnitsEnum.ACRE_IN): "Acre inch",
            str(UnitsEnum.ACRE_FT): "Acre feet",
        }
        if str(self) in map_description.keys():
            return map_description[str(self)]
        return None


class WeightUnitsEnum(graphene.Enum):
    G = "g"
    LB = "lb"
    OZ = "oz"
    KG = "kg"
    TONNE = "tonne"

    @property
    def description(self):
        map_description = {
            str(UnitsEnum.G): "Gram",
            str(UnitsEnum.LB): "Pound",
            str(UnitsEnum.OZ): "Ounce",
            str(UnitsEnum.KG): "kg",
            str(UnitsEnum.TONNE): "Tonne",
        }
        if str(self) in map_description.keys():
            return map_description[str(self)]
        return None

# class PaginatedTypeMixin(graphene.ObjectType):
#     """
#     parent class for paginating objects
#
#     child must override the objects field with graphene.List(ChildObjectType)
#     """
#
#     page = graphene.Int()  # required result paginated page
#     pages = graphene.Int()  # number of total pages
#     # True if there is a next page relative to current page
#     has_next = graphene.Boolean()
#     # True if there is a previous page relative to current page
#     has_prev = graphene.Boolean()
#     # child must override this field with graphene.List(ChildObjectType)
#     objects = None
#     total_objects = graphene.Int()  # number of total objects from all pages
