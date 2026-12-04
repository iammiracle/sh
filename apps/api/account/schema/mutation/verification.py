"""
Phone and email verification mutations.
"""
import graphene
from django.shortcuts import get_object_or_404
from django.utils.encoding import DjangoUnicodeDecodeError, force_str
from django.utils.http import urlsafe_base64_decode
from django.utils.translation import gettext_lazy as _
from graphql_jwt.decorators import login_required

from account.models import User
from account.phone_verification import get_phone_verifier
from account.tasks import send_email_success_mail_confirmation
from common.celery_helpers import enqueue
from common.mutation import BaseMutation
from common.tokens import email_confirmation_token_generator


class CheckPhoneNumber(BaseMutation):
    """
    Check phone number
    """

    class Arguments:
        code = graphene.String(
            required=True, description=_("One-time code for phone validation")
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
        uid = graphene.String(required=True, description=_("User uid"))
        token = graphene.String(required=True, description=_("Token"))

    @classmethod
    def mutate(cls, root, info, uid: str, token: str):
        try:
            user_id = force_str(urlsafe_base64_decode(uid))
        except DjangoUnicodeDecodeError as e:
            raise Exception("Invalid uid") from e
        user = get_object_or_404(User, id=user_id)
        if user.email_verified:
            raise Exception("Email already verified")
        if email_confirmation_token_generator.check_token(user, token):
            user.email_verified = True
            user.save()
            enqueue(
                send_email_success_mail_confirmation,
                user.email,
                user.get_full_name(),
            )
            return cls(ok=True)
        raise Exception("Invalid token")
