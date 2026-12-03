"""
Tests for Store (multi-tenant) model, StoreMembership, TenantMiddleware,
and the idempotent setup management command.
"""
import os
from io import StringIO
from types import SimpleNamespace
from typing import Any, cast
from unittest.mock import patch

from django.core.management import call_command
from django.http import Http404, HttpResponse
from django.test import TestCase, override_settings
from django_tenants.utils import get_public_schema_name, schema_context
from rest_framework import serializers as drf_serializers

from account.models import User
from shbackend.middleware import TenantMiddleware
from tenant.models import Domain, Store, StoreMembership
from tenant.serializers import StoreSerializer


class SetupCommandTests(TestCase):
    @override_settings(DOMAIN="test.sellhustle.local:8000")
    @patch.dict(
        os.environ,
        {
            "DJANGO_SUPERUSER_EMAIL": "admin@sellhustle.local",
            "DJANGO_SUPERUSER_PASSWORD": "StrongTestPassword!123",
        },
    )
    def test_setup_command_is_idempotent(self):
        out1 = StringIO()
        call_command("setup", stdout=out1)

        with schema_context(get_public_schema_name()):
            self.assertTrue(
                Store.objects.filter(schema_name=get_public_schema_name()).exists()
            )
            self.assertTrue(
                Domain.objects.filter(domain="test.sellhustle.local").exists()
            )
            self.assertTrue(
                User.objects.filter(
                    email="admin@sellhustle.local", is_superuser=True
                ).exists()
            )

        # Running a second time should succeed without duplicating records
        out2 = StringIO()
        call_command("setup", stdout=out2)
        self.assertIn("exists", out2.getvalue())


class TenantMiddlewareTests(TestCase):
    def test_inactive_store_raises_not_found(self):
        middleware = TenantMiddleware(get_response=lambda r: HttpResponse())
        inactive_store = Store(
            schema_name="inactive_shop", name="Inactive Shop", is_active=False
        )

        with patch(
            "django_tenants.middleware.main.TenantMainMiddleware.get_tenant",
            return_value=inactive_store,
        ):
            with self.assertRaises(Http404):
                middleware.get_tenant(Domain, "inactive.localhost")

    def test_active_store_is_returned(self):
        middleware = TenantMiddleware(get_response=lambda r: HttpResponse())
        active_store = Store(
            schema_name="active_shop", name="Active Shop", is_active=True
        )

        with patch(
            "django_tenants.middleware.main.TenantMainMiddleware.get_tenant",
            return_value=active_store,
        ):
            result = middleware.get_tenant(Domain, "active.localhost")
            self.assertEqual(result, active_store)


class StoreSerializerTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email="store-owner@example.com", password="Password!123"
        )

    def test_owner_and_schema_are_server_owned(self):
        serializer = StoreSerializer(
            context={"request": SimpleNamespace(user=self.user)}
        )
        fields = cast(Any, serializer).get_fields()
        self.assertTrue(fields["owner"].read_only)
        self.assertTrue(fields["schema_name"].read_only)

    def test_reserved_subdomain_is_rejected(self):
        serializer = StoreSerializer(
            data={"name": "Admin"},
            context={"request": SimpleNamespace(user=self.user)},
        )
        self.assertTrue(serializer.is_valid(), serializer.errors)
        with self.assertRaises(drf_serializers.ValidationError):
            serializer.save()


class StoreMembershipTests(TestCase):
    def test_owner_and_staff_permissions(self):
        with schema_context(get_public_schema_name()):
            owner = User.objects.create_user(
                email="owner@example.com", password="Password!123"
            )
            staff = User.objects.create_user(
                email="staff@example.com", password="Password!123"
            )
            outsider = User.objects.create_user(
                email="outsider@example.com", password="Password!123"
            )
            store = Store(
                schema_name="demo_shop",
                name="Demo Shop",
                owner=owner,
            )
            store.auto_create_schema = False
            store.save()

            StoreMembership.objects.create(
                store=store, user=owner, role=StoreMembership.Role.OWNER
            )
            StoreMembership.objects.create(
                store=store, user=staff, role=StoreMembership.Role.STAFF
            )

            self.assertTrue(store.is_owner(owner))
            self.assertTrue(store.has_member(owner))

            self.assertFalse(store.is_owner(staff))
            self.assertTrue(store.has_member(staff))

            self.assertFalse(store.is_owner(outsider))
            self.assertFalse(store.has_member(outsider))
