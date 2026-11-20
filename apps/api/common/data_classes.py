"""
Common data classes
"""
from dataclasses import dataclass
from typing import Type

from django.db import models
from graphene import InputObjectType, ObjectType
from rest_framework.serializers import ModelSerializer


@dataclass(frozen=True)
class MutationGenerator:
    serializer_class: Type[ModelSerializer]
    input_class: Type[InputObjectType]
    output_object: str
    output_type: Type[ObjectType]
    model_class: Type[models.Model]
    only_customer: bool = False
    only_client: bool = False
    only_logged: bool = False
    pk_field: str = 'uuid'
