"""Account serializer behaviour that depends on the active schema."""
from typing import cast

from django.test import TestCase
from django_tenants.utils import get_public_schema_name, schema_context
from rest_framework.utils.serializer_helpers import ReturnDict

from account.models import User
from account.serializers import CreateUserSerializer


class CreateUserSerializerPublicSchemaTests(TestCase):
    def test_customer_field_is_empty_for_a_public_signup(self):
        # Customer rows live in tenant schemas only. Signup happens on the
        # public schema, where the table does not exist, so reading it must
        # not hit the database.
        with schema_context(get_public_schema_name()):
            user = User.objects.create_user(
                email="signup@example.com", password="Password!123"
            )
            data = cast(ReturnDict, CreateUserSerializer(user).data)

        self.assertIsNone(data["customer"])
