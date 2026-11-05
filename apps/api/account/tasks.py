"""
Account tasks
"""
from django.core.mail import send_mail
from celery import shared_task
from django.template import loader

from shbackend.settings import FROM_EMAIL


@shared_task
def send_email_confirmation(email: str, user_name: str, link: str) -> None:
    """
    Send email confirmation
    :param email: email
    :param user_name: user full name
    :param link: link with token
    """
    html = loader.render_to_string(
        'mail/account/confirm_email.html',
        {'user_name': user_name, 'link': link},
    )
    send_mail(
        subject='Email confirmation',
        message=html,
        from_email=FROM_EMAIL,
        recipient_list=[email],
        html_message=html,
    )


@shared_task
def send_email_success_mail_confirmation(email: str, user_name: str) -> None:
    """
    Send email on success mail confirmation
    :param email: email
    :param user_name: user name
    :return:
    """
    html = loader.render_to_string(
        'mail/account/confirm_email_success.html',
        {'user_name': user_name},
    )
    send_mail(
        subject='Success email confirmation',
        message=html,
        from_email=FROM_EMAIL,
        recipient_list=[email],
        html_message=html,
    )


@shared_task
def send_password_reset(email: str, user_name: str, link: str) -> None:
    """
    Send password reset
    :param email: email
    :param user_name: user full name
    :param link: link with token
    """
    html = loader.render_to_string(
        'mail/account/request_reset_password.html',
        {'user_name': user_name, 'link': link},
    )
    send_mail(
        subject='Password reset',
        message=html,
        from_email=FROM_EMAIL,
        recipient_list=[email],
        html_message=html
    )


@shared_task
def send_email_success_reset_password(email: str, user_name: str) -> None:
    """
    Send email on success reset password
    :param email: email
    :param user_name: user name
    :return:
    """
    html = loader.render_to_string(
        'mail/account/reset_password_sucess.html',
        {'user_name': user_name},
    )
    send_mail(
        subject='Success reset password',
        message=html,
        from_email=FROM_EMAIL,
        recipient_list=[email],
        html_message=html,
    )