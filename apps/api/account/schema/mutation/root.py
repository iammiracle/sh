"""
Root account mutation type.
"""
import graphene
from django.utils.translation import gettext_lazy as _

from .addresses import CreateAddress, DeleteAddress, UpdateAddress
from .customers import (
    CreateCustomer,
    DeleteCustomer,
    DeleteCustomerAccount,
    UpdateCustomer,
    UpdateCustomerAccount,
)
from .passwords import ChangePassword, RequestResetPassword, ResetPassword
from .users import CreateUser, DeleteMyAccount, UpdateUser
from .verification import (
    CheckPhoneNumber,
    EmailConfirmation,
    ResendPhoneVerification,
)


class AccountMutation(graphene.ObjectType):
    """
    Account mutation
    """

    create_user = CreateUser.Field(description=_('Create user'))
    update_user = UpdateUser.Field(description=_('Update user'))
    delete_my_account = DeleteMyAccount.Field(
        description=_('Delete my own account')
    )
    create_address = CreateAddress.Field(description=_('create address'))
    update_address = UpdateAddress.Field(description=_('update address'))
    delete_address = DeleteAddress.Field(description=_('delete address'))
    check_phone_number = CheckPhoneNumber.Field(
        description=_('Check phone number')
    )
    resend_phone_verification = ResendPhoneVerification.Field(
        description=_('Resend phone verification sms')
    )
    email_confirmation = EmailConfirmation.Field(description=_('Confirm email'))
    request_reset_password = RequestResetPassword.Field(
        description=_('Request reset password')
    )
    reset_password = ResetPassword.Field(description=_('Reset password'))
    change_password = ChangePassword.Field(description=_('Change password'))
    update_customer_account = UpdateCustomerAccount.Field(
        description=_('Update customer account')
    )
    delete_customer_account = DeleteCustomerAccount.Field(
        description=_('Delete customer account')
    )
    create_customer = CreateCustomer.Field(description=_('Create Customer'))
    update_customer = UpdateCustomer.Field(description=_('Update Customer'))
    delete_customer = DeleteCustomer.Field(description=_('Delete Customer'))
