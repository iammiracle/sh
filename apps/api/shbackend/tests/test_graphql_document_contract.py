"""Frontend GraphQL document contract tests."""
from pathlib import Path

from django.conf import settings
from django.test import SimpleTestCase
from graphql import parse, validate

from shbackend.schema import schema


class GraphQLDocumentContractTests(SimpleTestCase):
    """Every frontend .gql document must validate against the API schema."""

    def test_frontend_documents_match_schema(self):
        apps_dir = Path(settings.BASE_DIR).parent
        documents = [
            path
            for path in apps_dir.rglob("*.gql")
            if "node_modules" not in path.parts and ".next" not in path.parts
        ]
        self.assertTrue(documents, "No frontend GraphQL documents found")

        failures = []
        for path in sorted(documents):
            errors = validate(
                schema.graphql_schema, parse(path.read_text(encoding="utf-8"))
            )
            if errors:
                failures.append(
                    f"{path.relative_to(apps_dir)}: "
                    + "; ".join(error.message for error in errors)
                )

        self.assertEqual(failures, [], "\n".join(failures))
