"""
Templated email helpers.

Email clients such as Gmail and Outlook strip <style> blocks, so the shared
mail stylesheet is inlined onto each element's style="" attribute before
sending (css-inline, which replaces the abandoned django-inlinecss).
"""
from functools import cache

import css_inline
from django.conf import settings
from django.contrib.staticfiles import finders
from django.core.exceptions import ImproperlyConfigured
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags

EMAIL_STYLESHEET = "css/mail/base.css"


@cache
def _email_css() -> str:
    """Read the mail stylesheet once per process via the staticfiles finders."""
    path = finders.find(EMAIL_STYLESHEET)
    if not path:
        raise ImproperlyConfigured(f"Email stylesheet not found: {EMAIL_STYLESHEET}")
    with open(path, encoding="utf-8") as css_file:
        return css_file.read()


def render_email(template_name: str, context: dict) -> str:
    """Render an email template and inline the mail stylesheet into it."""
    context = {
        "site_url": settings.PUBLIC_SITE_URL,
        "assets_url": settings.EMAIL_ASSETS_BASE_URL.rstrip("/"),
        "support_email": settings.SUPPORT_EMAIL,
        **context,
    }
    html = render_to_string(template_name, context)
    return css_inline.inline(
        html,
        extra_css=_email_css(),
        load_remote_stylesheets=False,
    )


def send_templated_email(
    *, subject: str, template_name: str, context: dict, to: list[str]
) -> None:
    """Render, inline and send an email with both HTML and plain-text bodies."""
    html = render_email(template_name, context)
    send_mail(
        subject=subject,
        message=strip_tags(html),
        from_email=settings.FROM_EMAIL,
        recipient_list=to,
        html_message=html,
    )
