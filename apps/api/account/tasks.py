"""
Account tasks
"""
from celery import shared_task

from common.email import send_templated_email


@shared_task
def send_email_confirmation(email: str, user_name: str, link: str) -> None:
    """
    Send email confirmation
    :param email: email
    :param user_name: user full name
    :param link: link with token
    """
    send_templated_email(
        subject='Email confirmation',
        template_name='mail/account/confirm_email.html',
        context={'user_name': user_name, 'link': link},
        to=[email],
    )


@shared_task
def send_email_success_mail_confirmation(email: str, user_name: str) -> None:
    """
    Send email on success mail confirmation
    :param email: email
    :param user_name: user name
    """
    send_templated_email(
        subject='Success email confirmation',
        template_name='mail/account/confirm_email_success.html',
        context={'user_name': user_name},
        to=[email],
    )


@shared_task
def send_password_reset(email: str, user_name: str, link: str) -> None:
    """
    Send password reset
    :param email: email
    :param user_name: user full name
    :param link: link with token
    """
    send_templated_email(
        subject='Password reset',
        template_name='mail/account/request_reset_password.html',
        context={'user_name': user_name, 'link': link},
        to=[email],
    )


@shared_task
def send_email_success_reset_password(email: str, user_name: str) -> None:
    """
    Send email on success reset password
    :param email: email
    :param user_name: user name
    """
    send_templated_email(
        subject='Success reset password',
        template_name='mail/account/reset_password_sucess.html',
        context={'user_name': user_name},
        to=[email],
    )
