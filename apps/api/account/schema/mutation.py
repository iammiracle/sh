"""
Account mutation
"""
import graphene
from django.contrib.auth import password_validation
from django.contrib.auth.tokens import (
    default_token_generator as reset_password_token_generator,
)
from django.db import connection, transaction
from django.db.models.deletion import ProtectedError
from django.shortcuts import get_object_or_404
from django.utils.encoding import DjangoUnicodeDecodeError, force_str
from django.utils.http import urlsafe_base64_decode
from django.utils.translation import gettext_lazy as _
from django_tenants.utils import get_public_schema_name
from graphql_jwt.decorators import login_required, user_passes_test
from rest_framework import serializers

from account.constants import UserType as UserChoicesType
from account.decorators import is_store_merchant
from account.models import User
from account.phone_verification import get_phone_verifier
from account.schema.inputs import (
    AddressInput,
    CustomerAccountInput,
    CustomerInput,
)
from account.schema.types import (
    AddressType,
    CustomerType,
)
from account.schema.types import (
    UserType as UserGqlType,
)
from account.serializers import (
    AddressSerializer,
    CreateUserSerializer,
    CustomerSerializer,
    UpdateUserSerializer,
)
from account.tasks import (
    send_email_success_mail_confirmation,
    send_email_success_reset_password,
    send_password_reset,
)
from account.utils import create_reset_password_link
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from common.mutation import (
    BaseMutation,
    BaseSerializerMutation,
)
from common.tenant_collector import delete_tenant_instance
from common.tokens import email_confirmation_token_generator
from common.types import CustomErrorType
from customer.models import Address, Customer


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
        obj: User = serializer.save()

        kwargs = {
            f: field.to_representation(obj)
            if isinstance(field, serializers.SerializerMethodField)
            else field.get_attribute(obj)
            for f, field in serializer.fields.items()
            if not field.write_only
        }

        if connection.schema_name == get_public_schema_name():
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


# Address

address_generator = MutationGenerator(
    serializer_class=AddressSerializer,
    model_class=Address,
    input_class=AddressInput,
    output_object='address',
    output_type=AddressType,
)


def get_address_serializer_kwargs(info, input):
    if info.context.user.is_authenticated:
        input['user'] = info.context.user.id
    return {'data': input, 'context': {'request': info.context}}


def object_validation(cls, info, obj):
    if (
        not is_store_merchant(info.context.user, getattr(info.context, "tenant", None))
        and obj.user != info.context.user
    ):
        raise Exception("This address does not belong to the user")


CreateAddress = generate_create_mutation(
    'CreateAddress',
    address_generator,
    override_functions={
        'get_serializer_kwargs': staticmethod(get_address_serializer_kwargs)
    },
)

address_generator_update = MutationGenerator(
    serializer_class=AddressSerializer,
    model_class=Address,
    input_class=AddressInput,
    output_object='address',
    output_type=AddressType,
    only_logged=True,
    pk_field='uuid',
)


UpdateAddress = generate_update_mutation(
    'UpdateAddress',
    address_generator_update,
    classmethod(object_validation),
)


DeleteAddress = generate_delete_mutation(
    mutation_name='DeleteAddress',
    mutation_generator=address_generator_update,
    object_validation=classmethod(object_validation),
)


class CheckPhoneNumber(BaseMutation):
    """
    Check phone number
    """

    class Arguments:
        code = graphene.String(
            required=True, description=_('One-time code for phone validation')
        )

    @classmethod
    @login_required
    def mutate(cls, root, info, code: str):
        user = info.context.user
        # Phone verification
        verifier = get_phone_verifier()
        if verifier.verify_phone(user.phone_number, code):
            user.phone_verified = True
            user.save()
            return CheckPhoneNumber(ok=True)
        return CheckPhoneNumber(ok=False)


class ResendPhoneVerification(BaseMutation):
    """
    Resend phone verification
    """

    @classmethod
    @login_required
    def mutate(cls, root, info):
        user = info.context.user
        # Send phone verification code
        verifier = get_phone_verifier()
        verifier.send_verification(user.phone_number)
        return CheckPhoneNumber(ok=True)


class EmailConfirmation(BaseMutation):
    """
    Email confirmation
    """

    class Arguments:
        uid = graphene.String(required=True, description=_('User uid'))
        token = graphene.String(required=True, description=_('Token'))

    @classmethod
    def mutate(cls, root, info, uid: str, token: str):
        try:
            user_id = force_str(urlsafe_base64_decode(uid))
        except DjangoUnicodeDecodeError as e:
            raise Exception('Invalid uid') from e
        user = get_object_or_404(User, id=user_id)
        if user.email_verified:
            raise Exception('Email already verified')
        if email_confirmation_token_generator.check_token(user, token):
            user.email_verified = True
            user.save()
            send_email_success_mail_confirmation.delay(
                user.email, user.get_full_name()
            )
            return cls(ok=True)
        raise Exception('Invalid token')


class RequestResetPassword(BaseMutation):
    class Arguments:
        email = graphene.String(
            required=True, description=_('email to restore password')
        )

    @classmethod
    def mutate(cls, root, info, email: str):
        # Always report success: the response must not reveal whether an
        # address is registered. Send only when the account exists and is
        # allowed to reset from this origin.
        user = User.objects.filter(email=email).first()
        if user is None:
            return cls(ok=True)
        if (
            connection.schema_name != get_public_schema_name()
            and user.user_type == UserChoicesType.CLIENT
        ):
            return cls(ok=True)

        link = create_reset_password_link(user, info)
        send_password_reset.delay(user.email, user.get_full_name(), link)

        return cls(ok=True)


class ResetPassword(BaseMutation):
    """
    Reset password
    """

    class Arguments:
        uid = graphene.String(required=True, description=_('User uid'))
        token = graphene.String(required=True, description=_('Token'))
        password = graphene.String(required=True, description=_('Password'))

    @classmethod
    def mutate(cls, root, info, uid: str, token: str, password: str):
        try:
            user_id = force_str(urlsafe_base64_decode(uid))
        except DjangoUnicodeDecodeError as e:
            raise Exception('Invalid uid') from e
        user = get_object_or_404(User, id=user_id)
        if connection.schema_name != get_public_schema_name() and user.user_type == UserChoicesType.CLIENT:
            raise Exception(_("Only registered customers can change their password here."))

        if reset_password_token_generator.check_token(user, token):
            try:
                password_validation.validate_password(password)
                user.set_password(password)
                user.save()
                send_email_success_reset_password.delay(
                    user.email, user.get_full_name()
                )
                return cls(ok=True)

            except Exception as e:
                raise Exception(' '.join(e.messages)) from e
        raise Exception('Invalid token')


class ChangePassword(BaseMutation):
    """
    Change password
    """

    class Arguments:
        current_password = graphene.String(
            required=True, description=_('Current Password')
        )
        new_password = graphene.String(
            required=True, description=_('New Password')
        )

    @classmethod
    @login_required
    def mutate(cls, root, info, current_password: str, new_password: str):
        user = get_object_or_404(User, uuid=info.context.user.uuid)
        if user.check_password(current_password):
            try:
                password_validation.validate_password(new_password)
                user.set_password(new_password)
                user.save()
                send_email_success_reset_password.delay(
                    user.email, user.get_full_name()
                )
                return cls(ok=True)
            except Exception as e:
                raise Exception(' '.join(e.messages)) from e
        else:
            raise Exception('Your current password is not correct')


class UpdateCustomerAccount(BaseMutation):
    class Arguments:
        uuid = graphene.UUID(required=True)
        input = CustomerAccountInput(required=True)

    customer = graphene.Field(UserGqlType)

    @classmethod
    @login_required
    @user_passes_test(lambda user: user.is_superuser)
    def mutate(cls, root, info, uuid, input):
        customer = get_object_or_404(User, uuid=uuid)
        serializer_kwargs = {
            'instance': customer,
            'data': input,
            'partial': True,
            'context': {'request': info.context},
        }
        serializer = UpdateUserSerializer(**serializer_kwargs)
        if serializer.is_valid():
            customer: User = serializer.save()
            return cls(ok=True, customer=customer)
        errors = CustomErrorType.from_errors(serializer.errors)

        return cls(errors=errors)


class DeleteCustomerAccount(BaseMutation):
    class Arguments:
        uuid = graphene.UUID(required=True)

    @classmethod
    @login_required
    @user_passes_test(lambda user: user.is_superuser)
    def mutate(cls, root, info, uuid):
        customer = get_object_or_404(User, uuid=uuid)
        customer.delete()
        return cls(ok=True)


# Customer
create_customer_generator = MutationGenerator(
    serializer_class=CustomerSerializer,
    input_class=CustomerInput,
    output_object='customer',
    output_type=CustomerType,
    model_class=Customer,
)
update_customer_generator = MutationGenerator(
    serializer_class=CustomerSerializer,
    input_class=CustomerInput,
    output_object='customer',
    output_type=CustomerType,
    model_class=Customer,
    only_client=True,
    pk_field='uuid',
)

CreateCustomer = generate_create_mutation(
    'CreateCustomer',
    create_customer_generator,
)
UpdateCustomer = generate_update_mutation(
    'UpdateCustomer',
    update_customer_generator,
)
DeleteCustomer = generate_delete_mutation(
    mutation_name='DeleteCustomer', mutation_generator=update_customer_generator
)


class AccountMutation(graphene.ObjectType):
    """
    Account mutation
    """

    create_user = CreateUser.Field(description=_('Create user'))
    update_user = UpdateUser.Field(description=_('Update user'))
    delete_my_account = DeleteMyAccount.Field(
        description=_('Delete my own account')
    )
    create_address = CreateAddress.Field(description=_('create address'))
    update_address = UpdateAddress.Field(description=_('update address'))
    delete_address = DeleteAddress.Field(description=_('delete address'))
    check_phone_number = CheckPhoneNumber.Field(
        description=_('Check phone number')
    )
    resend_phone_verification = ResendPhoneVerification.Field(
        description=_('Resend phone verification sms')
    )
    email_confirmation = EmailConfirmation.Field(description=_('Confirm email'))
    request_reset_password = RequestResetPassword.Field(
        description=_('Request reset password')
    )
    reset_password = ResetPassword.Field(description=_('Reset password'))
    change_password = ChangePassword.Field(description=_('Change password'))
    update_customer_account = UpdateCustomerAccount.Field(
        description=_('Update customer account')
    )
    delete_customer_account = DeleteCustomerAccount.Field(
        description=_('Delete customer account')
    )
    create_customer = CreateCustomer.Field(description=_('Create Customer'))
    update_customer = UpdateCustomer.Field(description=_('Update Customer'))
    delete_customer = DeleteCustomer.Field(description=_('Delete Customer'))
