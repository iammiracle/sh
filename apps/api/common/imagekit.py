from pathlib import Path

from django.conf import settings
from imagekitio import ImageKit

# imagekitio v5: only the private key is needed for server-side calls. Note that
# v5's `base_url` is the *API* host (default https://api.imagekit.io), not the
# delivery URL endpoint (IMAGEKIT_URL_ENDPOINT), so it must not be set to that.
imagekit = ImageKit(private_key=settings.IMAGEKIT_PRIVATE_KEY)


def upload_image(file_name, folder, file_data):
    """
    Upload a file to ImageKit and return (file_id, url).

    file_data may be an uploaded file / file-like object, bytes, or a filesystem
    path. Raises imagekitio.APIError if the upload fails.
    """
    if isinstance(file_data, str):  # a filesystem path (e.g. product/signals.py)
        file_data = Path(file_data)

    response = imagekit.files.upload(
        file=file_data,
        file_name=file_name,
        folder=f"/{folder}/",
        tags=["sample-tag"],
        is_private_file=False,
        use_unique_file_name=False,
    )
    return response.file_id, response.url


def delete_file(file_id):
    if file_id is None:
        return
    return imagekit.files.delete(file_id)
