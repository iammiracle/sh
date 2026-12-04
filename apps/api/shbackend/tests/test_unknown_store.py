"""Unknown or inactive store hostnames get a branded page, not a bare 404."""
from django.test import TestCase


class UnknownStoreHostTests(TestCase):
    def test_unknown_host_renders_the_store_not_found_page(self):
        response = self.client.get("/", HTTP_HOST="no-such-store.invalid")

        self.assertEqual(response.status_code, 404)
        self.assertContains(response, "This store", status_code=404)
        self.assertContains(response, "Powered by SellHustle", status_code=404)
