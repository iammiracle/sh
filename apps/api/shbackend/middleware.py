import datetime

from django_tenants.middleware.main import TenantMainMiddleware
from graphql_jwt.exceptions import PermissionDenied
from graphql_jwt.utils import get_http_authorization, jwt_decode

from account.constants import UserType
from account.models import User


class TenantMiddleware(TenantMainMiddleware):
    """
    Field is_active can be used to temporarily disable tenant and
    block access to their site. Modifying get_tenant method from
    TenantMiddleware allows us to check if tenant should be available
    """

    def get_tenant(self, domain_model, hostname):
        tenant = super().get_tenant(domain_model, hostname)
        if not tenant.is_active:
            raise self.TENANT_NOT_FOUND_EXCEPTION("Tenant is inactive")
        return tenant


class AuthCheckIat:
    @staticmethod
    def _authenticate(request):
        """
        Check if user is anonymous and JWT authorization header exist
        :param request: HttpRequest instance
        :return: Boolean
        """
        is_anonymous = not hasattr(request, 'user') or request.user.is_anonymous
        return is_anonymous and get_http_authorization(request) is not None

    def resolve(self, next, root, info, **args):
        context = info.context
        # Check if User.last_jwt_iat > token iat, raise error, stop evaluation
        if self._authenticate(context):
            jwt_decoded = jwt_decode(get_http_authorization(context))
            email = jwt_decoded['email']
            user = User.objects.get(email=email)
            iat = datetime.datetime.fromtimestamp(
                jwt_decoded['origIat'], tz=datetime.timezone.utc
            )
            if user.user_type == UserType.CLIENT and user.last_jwt_iat > iat:
                raise PermissionDenied('Use the new token')
        return next(root, info, **args)
