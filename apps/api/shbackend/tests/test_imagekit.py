"""Image uploads: ImageKit when configured, local storage otherwise."""
import tempfile
from pathlib import Path
from unittest.mock import patch

from django.core.files.storage import FileSystemStorage
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import SimpleTestCase, override_settings

from common.imagekit import LOCAL_FILE_PREFIX, delete_file, upload_image


@override_settings(IMAGEKIT_PRIVATE_KEY="test-key")
class ImageKitUploadTests(SimpleTestCase):
    @patch("common.imagekit._imagekit")
    def test_uploaded_file_is_sent_as_bytes(self, client):
        client.return_value.files.upload.return_value.file_id = "file-id"
        client.return_value.files.upload.return_value.url = "https://cdn.example/logo.png"
        upload = SimpleUploadedFile(
            "logo.png", b"\x89PNG-bytes", content_type="image/png"
        )

        self.assertEqual(
            upload_image("logo.png", "media_image", upload),
            ("file-id", "https://cdn.example/logo.png"),
        )

        sent = client.return_value.files.upload.call_args.kwargs["file"]
        self.assertIsInstance(sent, bytes)
        self.assertEqual(sent, b"\x89PNG-bytes")
        # The caller's file is left untouched.
        self.assertEqual(upload.read(), b"\x89PNG-bytes")

    @patch("common.imagekit._imagekit")
    def test_path_string_becomes_pathlike(self, client):
        client.return_value.files.upload.return_value.file_id = "file-id"
        client.return_value.files.upload.return_value.url = "https://cdn.example/a.png"

        upload_image("a.png", "folder", "/tmp/a.png")

        self.assertEqual(
            client.return_value.files.upload.call_args.kwargs["file"],
            Path("/tmp/a.png"),
        )

    @patch("common.imagekit._imagekit")
    def test_bytes_are_passed_through(self, client):
        client.return_value.files.upload.return_value.file_id = "file-id"
        client.return_value.files.upload.return_value.url = "https://cdn.example/a.png"

        upload_image("a.png", "folder", b"raw-bytes")

        self.assertEqual(
            client.return_value.files.upload.call_args.kwargs["file"], b"raw-bytes"
        )

    @patch("common.imagekit._imagekit")
    def test_incomplete_sdk_response_raises(self, client):
        client.return_value.files.upload.return_value.file_id = None
        client.return_value.files.upload.return_value.url = None

        with self.assertRaises(RuntimeError):
            upload_image("a.png", "folder", b"raw-bytes")


class LocalStorageUploadTests(SimpleTestCase):
    """Without a private key, uploads must still work end to end."""

    def setUp(self):
        media = tempfile.TemporaryDirectory()
        self.addCleanup(media.cleanup)
        self.media = Path(media.name)
        self.storage = FileSystemStorage(location=self.media, base_url="/media/")
        patcher = patch("common.imagekit.default_storage", self.storage)
        patcher.start()
        self.addCleanup(patcher.stop)
        settings_override = override_settings(IMAGEKIT_PRIVATE_KEY="")
        settings_override.enable()
        self.addCleanup(settings_override.disable)

    def test_upload_is_written_to_media_root(self):
        upload = SimpleUploadedFile("logo.png", b"png-bytes", content_type="image/png")

        file_id, url = upload_image("logo.png", "media_image", upload)

        self.assertTrue(file_id.startswith(LOCAL_FILE_PREFIX))
        self.assertEqual(url, "/media/uploads/media_image/logo.png")
        stored = self.media / "uploads/media_image/logo.png"
        self.assertEqual(stored.read_bytes(), b"png-bytes")

        delete_file(file_id)
        self.assertFalse(stored.exists())

    def test_file_name_cannot_escape_media_root(self):
        upload = SimpleUploadedFile("x.png", b"x")

        _, url = upload_image("../../escape.png", "media_image", upload)

        self.assertEqual(url, "/media/uploads/media_image/escape.png")
        self.assertFalse((self.media.parent / "escape.png").exists())

    def test_empty_file_id_is_a_noop(self):
        self.assertIsNone(delete_file(""))
