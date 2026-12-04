"""ImageKit adapter: Django file wrappers must become bytes."""
from pathlib import Path
from unittest.mock import patch

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import SimpleTestCase

from common.imagekit import upload_image


class UploadImageTests(SimpleTestCase):
    @patch("common.imagekit.imagekit")
    def test_uploaded_file_is_sent_as_bytes(self, imagekit):
        imagekit.files.upload.return_value.file_id = "file-id"
        imagekit.files.upload.return_value.url = "https://cdn.example/logo.png"
        upload = SimpleUploadedFile(
            "logo.png", b"\x89PNG-bytes", content_type="image/png"
        )

        self.assertEqual(
            upload_image("logo.png", "media_image", upload),
            ("file-id", "https://cdn.example/logo.png"),
        )

        sent = imagekit.files.upload.call_args.kwargs["file"]
        self.assertIsInstance(sent, bytes)
        self.assertEqual(sent, b"\x89PNG-bytes")
        # The caller's file is left untouched.
        self.assertEqual(upload.read(), b"\x89PNG-bytes")

    @patch("common.imagekit.imagekit")
    def test_path_string_becomes_pathlike(self, imagekit):
        imagekit.files.upload.return_value.file_id = "file-id"
        imagekit.files.upload.return_value.url = "https://cdn.example/a.png"

        upload_image("a.png", "folder", "/tmp/a.png")

        self.assertEqual(
            imagekit.files.upload.call_args.kwargs["file"], Path("/tmp/a.png")
        )

    @patch("common.imagekit.imagekit")
    def test_bytes_are_passed_through(self, imagekit):
        imagekit.files.upload.return_value.file_id = "file-id"
        imagekit.files.upload.return_value.url = "https://cdn.example/a.png"

        upload_image("a.png", "folder", b"raw-bytes")

        self.assertEqual(imagekit.files.upload.call_args.kwargs["file"], b"raw-bytes")
