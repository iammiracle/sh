"""
Twilio verification
"""
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

from shbackend.settings import (
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN,
    TWILIO_SERVICE_SID,
)


class TwilioVerification:
    """
    Twilio verification helper class
    """

    def __init__(self):
        client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
        self.verify = client.verify.services(TWILIO_SERVICE_SID)

    def send_verification(self, phone: str) -> None:
        try:
            self.verify.verifications.create(phone, channel='sms')
        except TwilioRestException as e:
            raise Exception(
                'Error sending verification. Please contact support'
            ) from e

    def verify_phone(self, phone: str, code: str) -> bool:
        try:
            verification = self.verify.verification_checks.create(
                to=phone, code=code
            )
            return verification.status == 'approved'
        except TwilioRestException as e:
            raise Exception(
                'Error verifying phone. Please contact support'
            ) from e
