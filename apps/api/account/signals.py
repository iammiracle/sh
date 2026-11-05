"""
Account signals
"""
from django.db.models.signals import post_save
from django.dispatch import receiver

from graphql_jwt.refresh_token.signals import refresh_token_rotated

from account.constants import UserType
from account.models import User, Customer


@receiver(refresh_token_rotated)
def revoke_refresh_token(sender, request, refresh_token, **kwargs):
    refresh_token.revoke(request)


@receiver(post_save, sender=User)
def create_customer(sender, instance: User, created: bool, **kwargs):
    """
    Create customer for customer account
    :param sender: sender
    :param instance: user isntance
    :param created: if it is created
    :param kwargs:
    :return:
    """
    if (
        created
        and instance.user_type == UserType.CUSTOMER
        and not hasattr(instance, 'customer')
    ):
        Customer.objects.create(
            user_id=instance.id,
            email=instance.email,
            first_name=instance.first_name,
            last_name=instance.last_name,
            phone_number=instance.phone_number,
            notes=instance.notes,
        )
