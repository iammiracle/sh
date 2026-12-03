"""
Common mutations
"""

from typing import Any

import graphene
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from graphene_django.rest_framework.mutation import SerializerMutation
from graphql_jwt.decorators import login_required
from rest_framework import serializers

from account.decorators import client_required, customer_required
from common.types import CustomErrorType


class BaseMutation(graphene.Mutation):
    """
    Base mutation class
    """

    class Meta:
        abstract = True

    ok = graphene.Boolean(
        default_value=False, description=_("Mutation was successfully")
    )
    errors = graphene.List(
        CustomErrorType,
        description=_("May contain more than one error for same field."),
        default_value=None,
    )

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, **kwargs)


class _AbstractSerializerMeta:
    """Graphene reads `abstract` from a `Meta` inner class; declared here so
    `BaseSerializerMutation` is never registered as a concrete mutation."""

    abstract = True


class BaseSerializerMutation(SerializerMutation):
    """
    Serializer Mutation Base
    """

    serializer_class: Any = None
    ok = graphene.Boolean(
        default_value=False, description=_('Mutation was successfully')
    )
    errors = graphene.List(
        CustomErrorType,
        description="May contain more than one error for same field.",
    )

    # Typed as Any so subclasses can declare their own `Meta` without a
    # class-object override error; graphene still reads `abstract` from it.
    Meta: Any = _AbstractSerializerMeta

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, **kwargs)

    @classmethod
    def mutate_and_get_payload(cls, root, info, **input):
        kwargs = cls.get_serializer_kwargs(root, info, **input)
        serializer = cls._meta.serializer_class(**kwargs)

        if serializer.is_valid():
            return cls.perform_mutate(serializer, info)
        errors = CustomErrorType.from_errors(serializer.errors)

        return cls(errors=errors)

    @classmethod
    def perform_mutate(cls, serializer, info):
        obj = serializer.save()

        kwargs = {
            f: field.to_representation(obj)
            if isinstance(field, serializers.SerializerMethodField)
            else field.get_attribute(obj)
            for f, field in serializer.fields.items()
            if not field.write_only
        }

        return cls(ok=True, errors=None, **kwargs)


class BaseCreateMutation(BaseMutation):
    serializer_class: Any = None

    class Arguments:
        input = ...

    @staticmethod
    def get_serializer_kwargs(info, input):
        return {"data": input, "context": {"request": info.context}}

    @classmethod
    def handle_error(cls, serializer):
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)

    @classmethod
    def handle_success(cls, serializer):
        serializer.save()
        return cls(
            ok=True,
        )

    @classmethod
    def mutate(cls, root, info, input):
        serializer = cls.serializer_class(**cls.get_serializer_kwargs(info, input))
        if serializer.is_valid():
            return cls.handle_success(serializer)

        return cls.handle_error(serializer)


class BaseLoggedCreateMutation(BaseCreateMutation):
    @classmethod
    @login_required
    def mutate(cls, root, info, input):
        return super(BaseLoggedCreateMutation, cls).mutate(root, info, input)


class BaseClientCreateMutation(BaseCreateMutation):
    @classmethod
    @client_required
    @login_required
    def mutate(cls, root, info, input):
        return super(BaseClientCreateMutation, cls).mutate(root, info, input)


class BaseCustomerCreateMutation(BaseCreateMutation):
    @classmethod
    @customer_required
    @login_required
    def mutate(cls, root, info, input):
        return super(BaseCustomerCreateMutation, cls).mutate(root, info, input)


class BaseUpdateMutation(BaseMutation):
    model: Any = None
    serializer_class: Any = None

    @staticmethod
    def get_serializer_kwargs(info, input, obj):
        return {
            "instance": obj,
            "data": input,
            "partial": True,
            "context": {"request": info.context},
        }

    @classmethod
    def handle_error(cls, serializer):
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)

    @classmethod
    def handle_success(cls, serializer):
        serializer.save()
        return cls(
            ok=True,
        )

    @classmethod
    def object_validation(cls, info, obj):
        return

    @classmethod
    def mutate(cls, root, info, **kwargs):
        input = kwargs.pop("input")
        obj = get_object_or_404(cls.model, **kwargs)
        cls.object_validation(info, obj)
        serializer = cls.serializer_class(**cls.get_serializer_kwargs(info, input, obj))
        if serializer.is_valid():
            return cls.handle_success(serializer)

        return cls.handle_error(serializer)


class BaseLoggedUpdateMutation(BaseUpdateMutation):
    @classmethod
    @login_required
    def mutate(cls, root, info, **kwargs):
        return super(BaseLoggedUpdateMutation, cls).mutate(root, info, **kwargs)


class BaseClientUpdateMutation(BaseUpdateMutation):
    @classmethod
    @client_required
    @login_required
    def mutate(cls, root, info, **kwargs):
        return super(BaseClientUpdateMutation, cls).mutate(root, info, **kwargs)


class BaseCustomerUpdateMutation(BaseUpdateMutation):
    @classmethod
    @customer_required
    @login_required
    def mutate(cls, root, info, **kwargs):
        return super(BaseCustomerUpdateMutation, cls).mutate(root, info, **kwargs)


class BaseDeleteMutation(BaseMutation):
    model: Any = None

    @classmethod
    def object_validation(cls, info, obj):
        return

    @classmethod
    def mutate(cls, root, info, **kwargs):
        obj = get_object_or_404(cls.model, **kwargs)
        cls.object_validation(info, obj)
        obj.delete()
        return cls(ok=True)


class BaseLoggedDeleteMutation(BaseDeleteMutation):
    @classmethod
    @login_required
    def mutate(cls, root, info, **kwargs):
        return super(BaseLoggedDeleteMutation, cls).mutate(root, info, **kwargs)


class BaseClientDeleteMutation(BaseDeleteMutation):
    @classmethod
    @client_required
    @login_required
    def mutate(cls, root, info, **kwargs):
        return super(BaseClientDeleteMutation, cls).mutate(root, info, **kwargs)


class BaseCustomerDeleteMutation(BaseDeleteMutation):
    @classmethod
    @customer_required
    @login_required
    def mutate(cls, root, info, **kwargs):
        return super(BaseCustomerDeleteMutation, cls).mutate(root, info, **kwargs)
