"""
Product utils
"""
import itertools
import re

from typing import Type

from django.db.models import Model, QuerySet

from product.constants import SLUG_FORMAT
from product.models import AttributeValue


def get_slug(name: str, model: Type[Model]) -> str:
    pre_slug = re.sub(SLUG_FORMAT, '', name)
    pre_slug = re.sub(r'\s', '-', pre_slug.lower())
    slug_number = model.objects.filter(slug__istartswith=pre_slug).count()
    slug_number += 1
    return f'{pre_slug}-{slug_number+1}'


def group_attribute_values(values: QuerySet[AttributeValue]) -> dict:
    data = {}
    for value in values:
        data.setdefault(value.attribute_id, []).append(value)
    return data


def get_values_combination(values: QuerySet[AttributeValue]) -> list:
    group_values = group_attribute_values(values)
    all_values_group = list(group_values.values())
    return list(itertools.product(*all_values_group))
