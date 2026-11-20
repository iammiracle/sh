"""Write the GraphQL SDL snapshot used by frontend codegen and contract tests."""
import os
import sys
from pathlib import Path

import django

PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "shbackend.settings")
django.setup()

from shbackend.schema import schema  # noqa: E402

OUTPUT = PROJECT_ROOT / "schema.graphql"
OUTPUT.write_text(str(schema), encoding="utf-8")
print(f"wrote {OUTPUT}")
