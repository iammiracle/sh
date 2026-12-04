"""
Password reset and change mutations.
"""
import graphene
from django.contrib.auth import password_validation
from django.contrib.auth.tokens import (
    default_token_generator as reset_password_token_generator,
)
from django.core.exceptions import ValidationError
from django.shortcuts import get_object_or_404
from django.utils.encoding import DjangoUnicodeDecodeError, force_str
from django.utils.http import urlsafe_base64_decode
from django.utils.translation import gettext_lazy as _
from django_tenants.utils import get_public_schema_name
from graphql_jwt.decorators import login_required

from account.constants import UserType as UserChoicesType
from account.models import User
from account.tasks import (
    send_email_success_reset_password,
    send_password_reset,
)
from account.utils import create_reset_password_link
from common.celery_helpers import enqueue
from common.mutation import BaseMutation
from common.schema import current_schema


class RequestResetPassword(BaseMutation):
    class Arguments:
        email = graphene.String(
            required=True, description=_("email to restore password")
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
            current_schema() != get_public_schema_name()
            and user.user_type == UserChoicesType.CLIENT
        ):
            return cls(ok=True)

        link = create_reset_password_link(user, info)
        enqueue(send_password_reset, user.email, user.get_full_name(), link)

        return cls(ok=True)


class ResetPassword(BaseMutation):
    """
    Reset password
    """

    class Arguments:
        uid = graphene.String(required=True, description=_("User uid"))
        token = graphene.String(required=True, description=_("Token"))
        password = graphene.String(required=True, description=_("Password"))

    @classmethod
    def mutate(cls, root, info, uid: str, token: str, password: str):
        try:
            user_id = force_str(urlsafe_base64_decode(uid))
        except DjangoUnicodeDecodeError as e:
            raise Exception("Invalid uid") from e
        user = get_object_or_404(User, id=user_id)
        if (
            current_schema() != get_public_schema_name()
            and user.user_type == UserChoicesType.CLIENT
        ):
            raise Exception(
                _("Only registered customers can change their password here.")
            )

        if reset_password_token_generator.check_token(user, token):
            try:
                password_validation.validate_password(password)
                user.set_password(password)
                user.save()
                enqueue(
                    send_email_success_reset_password,
                    user.email,
                    user.get_full_name(),
                )
                return cls(ok=True)

            except ValidationError as e:
                raise Exception(" ".join(e.messages)) from e
        raise Exception("Invalid token")


class ChangePassword(BaseMutation):
    """
    Change password
    """

    class Arguments:
        current_password = graphene.String(
            required=True, description=_("Current Password")
        )
        new_password = graphene.String(required=True, description=_("New Password"))

    @classmethod
    @login_required
    def mutate(cls, root, info, current_password: str, new_password: str):
        user = get_object_or_404(User, uuid=info.context.user.uuid)
        if user.check_password(current_password):
            try:
                password_validation.validate_password(new_password)
                user.set_password(new_password)
                user.save()
                enqueue(
                    send_email_success_reset_password,
                    user.email,
                    user.get_full_name(),
                )
                return cls(ok=True)
            except ValidationError as e:
                raise Exception(" ".join(e.messages)) from e
        else:
            raise Exception("Your current password is not correct")
