"""Image uploads: ImageKit when configured, local storage otherwise.

ImageKit is optional. Without ``IMAGEKIT_PRIVATE_KEY`` uploads are written to
Django's default storage under ``MEDIA_ROOT/uploads/<folder>/`` and served from
``MEDIA_URL``; the returned "file id" is prefixed with ``local:`` so deletes can
tell the two backends apart. The API therefore works with no third-party
account, which is what the local Compose stack and a home-server deployment
want.
"""
from pathlib import Path
from typing import Any

from django.conf import settings
from django.core.files import File as DjangoFile
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from imagekitio import ImageKit

LOCAL_FILE_PREFIX = "local:"

_client: ImageKit | None = None


def imagekit_configured() -> bool:
    return bool(settings.IMAGEKIT_PRIVATE_KEY)


def _imagekit() -> ImageKit:
    """Build the client lazily so a missing key cannot break startup."""
    global _client
    if _client is None:
        _client = ImageKit(private_key=settings.IMAGEKIT_PRIVATE_KEY)
    return _client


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


def _payload_bytes(payload: Any) -> bytes:
    if isinstance(payload, bytes):
        return payload
    if isinstance(payload, Path):
        return payload.read_bytes()
    payload.seek(0)
    return payload.read()


def _upload_local(file_name: str, folder: str, payload: Any) -> tuple[str, str]:
    directory = folder.strip("/")
    # Keep only the basename: a crafted name must not escape MEDIA_ROOT.
    path = default_storage.save(
        f"uploads/{directory}/{Path(file_name).name}",
        ContentFile(_payload_bytes(payload)),
    )
    return f"{LOCAL_FILE_PREFIX}{path}", default_storage.url(path)


def upload_image(file_name, folder, file_data) -> tuple[str, str]:
    """
    Upload a file and return (file_id, url).

    file_data may be an uploaded file / file-like object, bytes, or a filesystem
    path. Raises imagekitio.APIError when ImageKit is configured but the upload
    fails; configuration errors are never silently downgraded.
    """
    payload = _as_upload_payload(file_data)

    if not imagekit_configured():
        return _upload_local(file_name, folder, payload)

    response = _imagekit().files.upload(
        file=payload,
        file_name=file_name,
        folder=f"/{folder}/",
        tags=["sample-tag"],
        is_private_file=False,
        use_unique_file_name=False,
    )
    # The SDK models both fields as Optional even though a successful upload
    # returns them; refuse to hand callers empty values.
    if not response.file_id or not response.url:
        raise RuntimeError("ImageKit upload returned no file id and url")
    return response.file_id, response.url


def delete_file(file_id) -> None:
    if not file_id:
        return
    if file_id.startswith(LOCAL_FILE_PREFIX):
        default_storage.delete(file_id[len(LOCAL_FILE_PREFIX) :])
        return
    _imagekit().files.delete(file_id)
