"""
User creation, update and self-deletion mutations.
"""
from typing import cast

from django.db import transaction
from django.db.models.deletion import ProtectedError
from django_tenants.utils import get_public_schema_name
from graphql_jwt.decorators import login_required
from rest_framework import serializers

from account.models import User
from account.phone_verification import get_phone_verifier
from account.serializers import CreateUserSerializer, UpdateUserSerializer
from common.mutation import BaseMutation, BaseSerializerMutation
from common.schema import current_schema
from common.tenant_collector import delete_tenant_instance


class CreateUser(BaseSerializerMutation):
    """
    Create user
    """

    class Meta:
        serializer_class = CreateUserSerializer
        model_operations = ['create']

    @classmethod
    @transaction.atomic
    def perform_mutate(cls, serializer, info):
        obj = cast(User, serializer.save())

        kwargs = {
            f: field.to_representation(obj)
            if isinstance(field, serializers.SerializerMethodField)
            else field.get_attribute(obj)
            for f, field in serializer.fields.items()
            if not field.write_only
        }

        if current_schema() == get_public_schema_name():
            # Phone verification
            verifier = get_phone_verifier()
            verifier.send_verification(obj.phone_number)

        return cls(ok=True, errors=None, **kwargs)


class UpdateUser(BaseSerializerMutation):
    """
    Update user
    """

    class Meta:
        serializer_class = UpdateUserSerializer
        model_operations = ['update']

    @classmethod
    @login_required
    def get_serializer_kwargs(cls, root, info, **input):
        return {
            'instance': info.context.user,
            'data': input,
            'context': {'request': info.context},
            'partial': True,
        }


class DeleteMyAccount(BaseMutation):
    """
    Delete my account
    """

    @classmethod
    @login_required
    def mutate(cls, root, info):
        user = info.context.user
        user.custom_tenant_delete_instance = delete_tenant_instance.__get__(
            user
        )
        try:
            user.custom_tenant_delete_instance()
        except ProtectedError as exc:
            raise Exception(
                "Transfer ownership or delete your stores before deleting your account."
            ) from exc
        return DeleteMyAccount(ok=True)
