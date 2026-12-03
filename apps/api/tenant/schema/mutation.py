"""
Store GraphQL mutations.
"""
import abc
from typing import cast

import graphene
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from django_tenants.utils import get_public_schema_name
from graphql_jwt.decorators import login_required

from account.tasks import send_email_confirmation
from account.utils import create_confirm_email_link
from common.celery_helpers import enqueue
from common.mutation import BaseMutation
from common.schema import current_schema
from common.types import CustomErrorType
from shbackend.auth_exchange import issue_auth_code
from tenant.models import Store
from tenant.schema.input import CreateStoreInput, UpdateStoreInput
from tenant.schema.types import StoreType
from tenant.serializers import StoreSerializer


class CreateStore(BaseMutation):
    class Arguments:
        input = CreateStoreInput(required=True)

    store = graphene.Field(StoreType)
    auth_code = graphene.String(
        description="Short-lived, single-use exchange code for cross-subdomain SSO."
    )

    @classmethod
    @login_required
    def mutate(cls, root, info, input):
        user = info.context.user
        if current_schema() != get_public_schema_name():
            return cls(ok=False, store=None)

        serializer = StoreSerializer(
            data=input,
            context={"request": info.context},
        )
        if serializer.is_valid():
            store = cast(Store, serializer.save())
            enqueue(
                send_email_confirmation,
                user.email,
                user.get_full_name(),
                create_confirm_email_link(user, info),
            )
            return cls(ok=True, store=store, auth_code=issue_auth_code(user.id))

        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class UpdateStore(BaseMutation):
    """Update a store's profile or branding settings."""

    store = graphene.Field(StoreType)

    class Arguments:
        store_id = graphene.UUID(required=True, description=_("Store UUID"))
        input = UpdateStoreInput(required=True)

    @classmethod
    @login_required
    def mutate(cls, root, info, store_id, input):
        store: Store = get_object_or_404(Store, uuid=store_id)
        if not store.has_member(info.context.user):
            raise PermissionError("This user does not have access to this store")

        serializer = StoreSerializer(
            instance=store,
            data=input,
            partial=True,
            context={"request": info.context},
        )
        if serializer.is_valid():
            store = cast(Store, serializer.save())
            return cls(ok=True, store=store)

        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class ActionStoreBase(BaseMutation):
    """Base mutation for owner-only lifecycle actions on a Store."""

    class Arguments:
        store_id = graphene.UUID(required=True, description=_("Store UUID"))

    @classmethod
    @abc.abstractmethod
    def store_action(cls, store: Store, **kwargs):
        pass

    @classmethod
    @login_required
    def mutate(cls, root, info, store_id, **kwargs):
        store: Store = get_object_or_404(Store, uuid=store_id)
        if not store.is_owner(info.context.user):
            raise PermissionError("Only the store owner can perform this action")
        cls.store_action(store, **kwargs)
        return cls(ok=True)


class DeactivateStore(ActionStoreBase):
    """Temporarily disable a store and block requests to its subdomain."""

    @classmethod
    def store_action(cls, store: Store, **kwargs):
        store.is_active = False
        store.save(update_fields=["is_active"])


class DeleteStore(ActionStoreBase):
    """Permanently delete a store and its PostgreSQL schema.

    The merchant must repeat the store name. The row and schema are removed
    together so a later store with the same subdomain cannot inherit data from
    an orphaned schema.
    """

    class Arguments:
        store_id = graphene.UUID(required=True, description=_("Store UUID"))
        confirm_name = graphene.String(
            required=True, description=_("Repeat the store name to confirm")
        )

    @classmethod
    def store_action(cls, store: Store, **kwargs):
        if (store.name or "").strip() != kwargs["confirm_name"].strip():
            raise ValueError("Store name does not match; store was not deleted.")
        store.delete(force_drop=True)


class StoreMutation(graphene.ObjectType):
    create_store = CreateStore.Field(description=_("Create store"))
    update_store = UpdateStore.Field(description=_("Update store"))
    deactivate_store = DeactivateStore.Field(description=_("Deactivate store"))
    delete_store = DeleteStore.Field(description=_("Delete store"))
