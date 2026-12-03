"""Store deletion protection tests."""
from typing import Any, cast

from django.db import models
from django.test import SimpleTestCase

from tenant.models import Store


class StoreDeletionProtectionTests(SimpleTestCase):
    def test_store_owner_uses_protect_and_auto_drop_schema_is_false(self):
        owner_field = Store._meta.get_field("owner")
        self.assertIs(
            cast(Any, owner_field.remote_field).on_delete, models.PROTECT
        )
        self.assertFalse(Store.auto_drop_schema)
