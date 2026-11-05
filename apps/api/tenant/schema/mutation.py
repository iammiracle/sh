"""
Mutation
"""
import abc
import graphene

from django.shortcuts import get_object_or_404
from django.utils.translation import gettext_lazy as _
from rest_framework import serializers
from django_tenants.utils import get_public_schema_name
from account.constants import UserType 

from graphql_jwt.decorators import login_required

from account.utils import create_confirm_email_link
from account.tasks import send_email_confirmation
from common.mutation import BaseSerializerMutation, BaseMutation
from common.types import CustomErrorType
from tenant.schema import DomainType, TenantType, StoreType
from tenant.schema.input import CreateStoreInput, UpdateStoreInput
from tenant.serializers import StoreSerializer  # TenantSerializer
from tenant.models import Tenant, Store
from django.db import connection

class CreateStore(BaseMutation):
    class Arguments:
        input = CreateStoreInput()

    store = graphene.Field(StoreType)

    @classmethod
    @login_required
    def mutate(cls, root, info, **input):
        serializer_kwargs = {
            'data': input.get('input'),
            'context': {'request': info.context},
        }

        serializer = StoreSerializer(**serializer_kwargs)
        if serializer.is_valid():
            store: Store = serializer.save()
            user = info.context.user
            #return client from tenant 
            if connection.schema_name != get_public_schema_name() and user.user_type == UserType.CLIENT:
                return cls(ok=False,store=None)
            # Email confirmation
            send_email_confirmation.delay(
                user.email,
                user.get_full_name(),
                create_confirm_email_link(user,info),
            )
            return cls(ok=True, store=store)
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)

class UpdateStore(BaseMutation):
    """
    Update tenant
    """
    store = graphene.Field(StoreType)

    class Arguments:
        store_id = graphene.UUID(required=True, description=_('Store UUID'))
        input = UpdateStoreInput(required=True)

    @classmethod
    @login_required
    def mutate(cls, root, info, store_id, input):
        store: Store = get_object_or_404(Store, uuid=store_id)
        if store.user != info.context.user:
            raise Exception('This user does not have access to this tenant')
        serializer_kwargs = {
            'instance': store,
            'data': input,
            'partial': True,
            'context': {'request': info.context},
        }
        serializer = StoreSerializer(**serializer_kwargs)
        if serializer.is_valid():
            store: Store = serializer.save()
            return cls(ok=True, store=store)
        errors = CustomErrorType.from_errors(serializer.errors)
        return cls(errors=errors)


class ActionStoreBase(BaseMutation):
    """
    Action tenant base to validate tenant id and user access
    """

    class Arguments:
        store_id = graphene.UUID(required=True, description=_('Store UUID'))

    @classmethod
    @abc.abstractmethod
    def store_action(cls, store: Store, **kwargs):
        pass

    @classmethod
    @login_required
    def mutate(cls, root, info, store_id, **kwargs):
        store: Store = get_object_or_404(Store, uuid=store_id)
        if store.user != info.context.user:
            raise Exception('This user does not have access to this store')
        cls.store_action(store, **kwargs)

        return ActionStoreBase(ok=True)


class DeactivateStore(ActionStoreBase):
    """
    Deactivate tenant
    """

    @classmethod
    def store_action(cls, store: Store, **kwargs):
        store.tenant.is_active = False
        store.tenant.save()


class DeleteStore(ActionStoreBase):
    """
    Delete tenant
    """

    @classmethod
    def store_action(cls, store: Store, **kwargs):
        store.tenant.delete()

# class CreateTenant(BaseMutation):
#     class Arguments:
#         input = UpdateTenantInput(required=True)
#
#     domains = graphene.List(DomainType)
#     tenant = graphene.Field(TenantType)
#
#     @classmethod
#     @login_required
#     def mutate(cls, root, info, **input):
#         serializer_kwargs = {
#             'data': input.get('input'),
#             'context': {'request': info.context},
#         }
#         serializer = TenantSerializer(**serializer_kwargs)
#         if serializer.is_valid():
#             tenant: Tenant = serializer.save()
#             user = info.context.user
#             # Email confirmation
#             send_email_confirmation.delay(
#                 user.email,
#                 user.get_full_name(),
#                 create_confirm_email_link(user),
#             )
#             return cls(ok=True, domains=tenant.domains.all(), tenant=tenant)
#         errors = CustomErrorType.from_errors(serializer.errors)
#         return cls(errors=errors)
#
#
# class UpdateTenant(BaseMutation):
#     """
#     Update tenant
#     """
#
#     domains = graphene.List(graphene.NonNull(DomainType), required=True)
#
#     class Arguments:
#         tenant_id = graphene.ID(required=True, description=_('Tenant id'))
#         input = UpdateTenantInput(required=True)
#
#     @classmethod
#     @login_required
#     def mutate(cls, root, info, tenant_id, input):
#         tenant: Tenant = get_object_or_404(Tenant, id=tenant_id)
#         if tenant.user != info.context.user:
#             raise Exception('This user does not have access to this tenant')
#         serializer_kwargs = {
#             'instance': tenant,
#             'data': input,
#             'partial': True,
#             'context': {'request': info.context},
#         }
#         serializer = TenantSerializer(**serializer_kwargs)
#         if serializer.is_valid():
#             tenant: Tenant = serializer.save()
#             return cls(ok=True, domains=tenant.domains.all())
#         errors = CustomErrorType.from_errors(serializer.errors)
#
#         return cls(errors=errors)


# class ActionTenantBase(BaseMutation):
#     """
#     Action tenant base to validate tenant id and user access
#     """
#
#     class Arguments:
#         tenant_id = graphene.ID(required=True, description=_('Tenant id'))
#
#     @classmethod
#     @abc.abstractmethod
#     def tenant_action(cls, tenant: Tenant, **kwargs):
#         pass
#
#     @classmethod
#     @login_required
#     def mutate(cls, root, info, tenant_id, **kwargs):
#         tenant: Tenant = get_object_or_404(Tenant, id=tenant_id)
#         if tenant.user != info.context.user:
#             raise Exception('This user does not have access to this tenant')
#         cls.tenant_action(tenant, **kwargs)
#
#         return ActionTenantBase(ok=True)
#
#
# class DeactivateTenant(ActionTenantBase):
#     """
#     Deactivate tenant
#     """
#
#     @classmethod
#     def tenant_action(cls, tenant: Tenant, **kwargs):
#         tenant.is_active = False
#         tenant.save()
#
#
# class DeleteTenant(ActionTenantBase):
#     """
#     Delete tenant
#     """
#
#     @classmethod
#     def tenant_action(cls, tenant: Tenant, **kwargs):
#         tenant.delete()


# class TenantMutation(graphene.ObjectType):
#     """
#     Tenant mutations
#     """
#
#
#
#     create_tenant = CreateTenant.Field(description=_('Create tenant'))
#     update_tenant = UpdateTenant.Field(description=_('Update tenant'))
#     deactivate_tenant = DeactivateTenant.Field(
#         description=_('Deactivate tenant')
#     )
#     delete_tenant = DeleteTenant.Field(description=_('Delete tenant'))


class StoreMutation(graphene.ObjectType):
    create_store = CreateStore.Field(description=_('Create store'))
    update_store = UpdateStore.Field(description=_('Update store'))
    deactivate_store = DeactivateStore.Field(description=_('Deactivate store'))
    delete_store = DeleteStore.Field(description=_('Delete store'))
