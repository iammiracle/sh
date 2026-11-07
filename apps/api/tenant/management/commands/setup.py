"""
First-run setup. Idempotent: creates what is missing and changes nothing that
exists, so it is safe on every start (after migrate_schemas).

- The public tenant and its domain: the platform itself, not a store.
  django-tenants needs it to route requests for the main host.
- A superuser, if none exists. tenant/signals.py copies the superuser into
  every new store, so store signup fails without one.

Usage: python manage.py setup
"""

import os

from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction
from django_tenants.utils import get_public_schema_name, schema_context

from account.models import User
from tenant.models import Domain, Tenant


class Command(BaseCommand):
    help = "Create the public tenant and the first superuser if they don't exist."

    def handle(self, *args, **options):

        # Tenants, domain and platform users live in the public schema.
        with schema_context(get_public_schema_name()):
           self.ensure_public_tenant()
           self.ensure_superuser()

    def ensure_public_tenant(self):
        # DOMAIN is e.g. "localhost:8000"; django-tenants matches the host
        # without the port, so the domain row must be "localhost".
        hostname = settings.DOMAIN.split(":")[0]
        # Tenant and domain are created together or not at all.
        with transaction.atomic():
            tenant, created = Tenant.objects.get_or_create(
                schema_name=get_public_schema_name()
            )
            _, domain_created = Domain.objects.get_or_create(
                domain=hostname,
                defaults={"tenant": tenant, "is_primary": True},
            )
        self.stdout.write(
            f"public tenant: {'created' if created else 'exists'}; "
            f"domain {hostname}: {'created' if domain_created else 'exists'}"
        )

    def ensure_superuser(self):
        # Your check: if one exists, there is nothing to do.
        if User.objects.filter(is_superuser=True).exists():
            self.stdout.write("superuser: exists")
            return
        email = os.environ.get("DJANGO_SUPERUSER_EMAIL")
        password = os.environ.get("DJANGO_SUPERUSER_PASSWORD")
        if not (email and password):
            # Warn, don't fail: the API can still start; sign-up can't.
            self.stderr.write(self.style.WARNING(
                "superuser: none exists and DJANGO_SUPERUSER_EMAIL / "
                "DJANGO_SUPERUSER_PASSWORD are not set. Store sign-up will fail "
                "until one exists (tenant/signals.py copies it into each store)."
            ))
            return
        User.objects.create_superuser(email=email, password=password) # pyright: ignore[reportCallIssue]  # custom manager: email login, no username
        self.stdout.write(f"superuser: created {email}")
