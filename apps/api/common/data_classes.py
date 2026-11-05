"""
Common data classes
"""
from typing import Type
from dataclasses import dataclass

from django.db import models

from rest_framework.serializers import ModelSerializer
from graphene import InputObjectType, ObjectType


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
