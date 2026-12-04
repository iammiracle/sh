"""
First-run setup. Idempotent: creates what is missing and changes nothing that
exists, so it is safe on every start (after migrate_schemas).

- The public platform store and its domain: the platform itself, not a merchant store.
  django-tenants needs it to route requests for the main host.
- A platform superuser, if none exists (global account.User lives in the public schema).

Usage: python manage.py setup
"""
import os

from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction
from django_tenants.utils import get_public_schema_name, schema_context

from account.models import User
from tenant.models import Domain, Store


class Command(BaseCommand):
    help = (
        "Create the public platform store and the first superuser if they don't exist."
    )

    def handle(self, *args, **options):
        with schema_context(get_public_schema_name()):
            self.ensure_public_store()
            self.ensure_superuser()

    def ensure_public_store(self):
        # DOMAIN is e.g. "localhost:8000"; django-tenants matches the host
        # without the port, so the domain row must be "localhost".
        hostname = settings.DOMAIN.split(":")[0]
        with transaction.atomic():
            store, created = Store.objects.get_or_create(
                schema_name=get_public_schema_name(),
                defaults={"name": "SellHustle"},
            )
            _, domain_created = Domain.objects.get_or_create(
                domain=hostname,
                defaults={"tenant": store, "is_primary": True},
            )
        self.stdout.write(
            f"public store: {'created' if created else 'exists'}; "
            f"domain {hostname}: {'created' if domain_created else 'exists'}"
        )

    def ensure_superuser(self):
        if User.objects.filter(is_superuser=True).exists():
            self.stdout.write("superuser: exists")
            return
        email = os.environ.get("DJANGO_SUPERUSER_EMAIL")
        password = os.environ.get("DJANGO_SUPERUSER_PASSWORD")
        if not (email and password):
            self.stderr.write(
                self.style.WARNING(
                    "superuser: none exists and DJANGO_SUPERUSER_EMAIL / "
                    "DJANGO_SUPERUSER_PASSWORD are not set. Store sign-up will fail "
                    "until one exists (tenant/signals.py copies it into each store)."
                )
            )
            return
        User.objects.create_superuser(
            email=email, password=password
        )  # pyright: ignore[reportCallIssue]
        self.stdout.write(f"superuser: created {email}")
