"""
Account managers
"""
from django.contrib.auth.base_user import BaseUserManager
from django.utils.translation import gettext_lazy as _

from account.constants import UserType
from order.models import Order
from django.db.models import JSONField  # type: ignore
from django.db.models import Q, QuerySet, Value
from django.db.models.expressions import Exists, OuterRef


class CustomUserManager(BaseUserManager):
    """
    Custom user model manager where email is the unique identifiers
    for authentication instead of usernames.
    """
    use_in_migrations = True

    def create_user(self, email: str, password: str, **extra_fields):
        """
        Create user
        Args:
            email: email
            password: password
            **extra_fields: extra fields

        Returns: New user

        """
        if not email:
            raise ValueError(_('Email is required'))
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password, **extra_fields):
        """
        Create a super suer
        Args:
            email: email
            password: password
            **extra_fields: extra fields

        Returns: super users

        """
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError(_('Superuser must have is_staff=True.'))
        if extra_fields.get('is_superuser') is not True:
            raise ValueError(_('Superuser must have is_superuser=True.'))
        return self.create_user(email, password, **extra_fields)

    # def customers(self):
    #     orders = Order.objects.values("user_id")
    #     return self.get_queryset().filter(
    #         Q(is_staff=False)
    #         | (
    #             Q(is_staff=True)
    #             & (Exists(orders.filter(user_id=OuterRef("pk"))))
    #         )
    #     )
    #
    # def staff(self):
    #     return self.get_queryset().filter(is_staff=True)


class ClientAccountManager(CustomUserManager):
    def get_queryset(self):
        return super().get_queryset().filter(user_type=UserType.CLIENT)


class CustomerAccountManager(CustomUserManager):
    def get_queryset(self):
        return super().get_queryset().filter(user_type=UserType.CUSTOMER)


class StaffAccountManager(CustomUserManager):
    """
    Staff manager
    """

    def get_queryset(self):
        """
        Override all() queryset
        :return: queryset
        """
        return super().get_queryset().filter(is_staff=True)
