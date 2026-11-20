from django.contrib.auth.base_user import AbstractBaseUser
from django.contrib.auth.tokens import PasswordResetTokenGenerator


class EmailConfirmationTokenGenerator(PasswordResetTokenGenerator):
    def _make_hash_value(self, user: AbstractBaseUser, timestamp: int) -> str:
        """
        Hash the user's primary key, email_verified flag, last_login, timestamp,
        and email so the token is automatically invalidated once email_verified
        flips to True or the user logs in.
        """
        login_timestamp = (
            ""
            if user.last_login is None
            else user.last_login.replace(microsecond=0, tzinfo=None)
        )
        email_field = user.get_email_field_name()
        email = getattr(user, email_field, "") or ""
        email_verified = getattr(user, "email_verified", False)
        return f"{user.pk}{email_verified}{login_timestamp}{timestamp}{email}"


email_confirmation_token_generator = EmailConfirmationTokenGenerator()
