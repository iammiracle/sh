from pathlib import Path
from typing import Any

from django.conf import settings
from django.core.files import File as DjangoFile
from imagekitio import ImageKit

# imagekitio v5: only the private key is needed for server-side calls. Note that
# v5's `base_url` is the *API* host (default https://api.imagekit.io), not the
# delivery URL endpoint (IMAGEKIT_URL_ENDPOINT), so it must not be set to that.
imagekit = ImageKit(private_key=settings.IMAGEKIT_PRIVATE_KEY)


def _as_upload_payload(file_data: Any) -> Any:
    """Convert a Django file wrapper into something imagekitio accepts.

    imagekitio takes bytes, an io.IOBase, a PathLike or a
    (name, bytes, mime) tuple. A Django `File`/`UploadedFile` is a wrapper
    around one of those, not an IOBase, so passing it straight through raises
    "Expected entry at `file` to be bytes, an io.IOBase instance, ...".
    """
    if isinstance(file_data, DjangoFile):
        file_data.seek(0)
        data = file_data.read()
        file_data.seek(0)  # leave the caller's file where it was
        return data
    if isinstance(file_data, str):
        return Path(file_data)
    return file_data


def upload_image(file_name, folder, file_data):
    """
    Upload a file to ImageKit and return (file_id, url).

    file_data may be an uploaded file / file-like object, bytes, or a filesystem
    path. Raises imagekitio.APIError if the upload fails.
    """
    response = imagekit.files.upload(
        file=_as_upload_payload(file_data),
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
