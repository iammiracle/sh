"""
ProductMedia signals: upload to ImageKit without relying on shared local disk
between API and Celery worker containers, and enqueue CDN deletes via
transaction.on_commit.
"""
import logging
import os

from django.db import transaction
from django.db.models.signals import post_save, pre_delete
from django.dispatch import receiver

from common.celery_helpers import enqueue
from common.imagekit import delete_file, upload_image
from shbackend import celery_app

from . import models

logger = logging.getLogger(__name__)


@receiver(post_save, sender=models.ProductMedia)
def media_upload_signal(instance: models.ProductMedia, created, *args, **kwargs):
    """
    Upload newly created ProductMedia directly to ImageKit while the local
    uploaded file is still present in the API container, avoiding cross-container
    filesystem assumptions and sleep-based race conditions.
    """
    if not created or instance.imagekit_url or not instance.image:
        return

    try:
        file_path = instance.image.path
    except (NotImplementedError, ValueError):
        return

    if not file_path or not os.path.exists(file_path):
        return

    try:
        file_name = os.path.basename(file_path)
        file_id, url = upload_image(file_name, "media_image", file_path)
        models.ProductMedia.objects.filter(pk=instance.pk).update(
            imagekit_fileId=file_id,
            imagekit_url=url,
        )
    except Exception:
        logger.exception(
            "Failed to upload ProductMedia(id=%s) to ImageKit", instance.pk
        )
        return

    try:
        os.remove(file_path)
    except OSError:
        pass


@receiver(pre_delete, sender=models.ProductMedia)
def delete_media_signal(instance: models.ProductMedia, *args, **kwargs):
    if instance.imagekit_fileId:
        file_id = instance.imagekit_fileId
        transaction.on_commit(lambda: enqueue(delete_media, file_id))


@celery_app.task(autoretry_for=(Exception,), retry_backoff=True, max_retries=3)
def delete_media(file_id: str):
    delete_file(file_id)
