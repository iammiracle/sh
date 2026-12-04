"""
Phone verification backends.

PHONE_VERIFICATION_BACKEND selects how one-time codes are sent and checked:

- "twilio"  (default) real SMS through Twilio Verify.
- "console" development only: no SMS is sent; the code is written to the API
            log and PHONE_VERIFICATION_DEMO_CODE is accepted. settings.py refuses
            to start with this backend when DEBUG is False.
"""
import logging
from typing import Protocol

from django.conf import settings

logger = logging.getLogger(__name__)


class PhoneVerifier(Protocol):
    def send_verification(self, phone: str) -> None:
        ...

    def verify_phone(self, phone: str, code: str) -> bool:
        ...


class ConsoleVerification:
    """Development backend: logs the demo code instead of sending an SMS."""

    def __init__(self, demo_code: str):
        self.demo_code = demo_code

    def send_verification(self, phone: str) -> None:
        logger.warning(
            "Phone verification (console backend): code for %s is %s",
            phone,
            self.demo_code,
        )

    def verify_phone(self, phone: str, code: str) -> bool:
        return code == self.demo_code


def get_phone_verifier() -> PhoneVerifier:
    """Return the verification backend configured in settings."""
    if settings.PHONE_VERIFICATION_BACKEND == "console":
        return ConsoleVerification(settings.PHONE_VERIFICATION_DEMO_CODE)

    from account.twilio_verification import TwilioVerification

    return TwilioVerification()
