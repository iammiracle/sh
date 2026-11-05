from django.dispatch import receiver
from django.db.models.signals import post_save, pre_delete
from . import models
from shbackend import celery_app
from common.imagekit import upload_image, delete_file
import os
from django.db import connection
import time

@receiver(post_save, sender=models.ProductMedia)
def media_upload_signal(instance: models.ProductMedia, created, *args, **kwargs):
    if created:
        media_upload.delay(instance.id)

@receiver(pre_delete, sender=models.ProductMedia)
def delete_media_signal(instance: models.ProductMedia, *args, **kwargs):
    if instance.imagekit_fileId:
        delete_media.delay(instance.imagekit_fileId)


@celery_app.task()
def media_upload(instance_id):
    time.sleep(1)
    try:
        instance = models.ProductMedia.objects.get(id=instance_id)
    except models.ProductMedia.DoesNotExist:
        return
    
    if not instance.image or not instance.image.path:
        return

    _id, url = upload_image(instance.image.path.split('/')[-1], 'media_image', instance.image.path)
    instance.imagekit_fileId = _id
    instance.imagekit_url = url
    instance.save()

    try:
        os.remove(instance.image.path)
    except FileNotFoundError:
        pass

@celery_app.task()
def delete_media(file_id):
    delete_file(file_id)
