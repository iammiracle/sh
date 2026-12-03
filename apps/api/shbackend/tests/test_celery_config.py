"""Celery namespace configuration tests."""
from django.conf import settings
from django.test import SimpleTestCase

from shbackend.celery import app as celery_app


class CeleryConfigTests(SimpleTestCase):
    def test_celery_reads_django_celery_namespace(self):
        self.assertEqual(celery_app.conf.broker_url, settings.CELERY_BROKER_URL)
        self.assertEqual(
            celery_app.conf.result_backend, settings.CELERY_RESULT_BACKEND
        )
        self.assertEqual(celery_app.conf.task_serializer, "json")
