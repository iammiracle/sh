SHELL = /bin/bash

# uv runs commands in the project's .venv (created by `uv sync`).
manage = uv run python manage.py

host = 0
port = 8000

.PHONY: migrate migrations setup tenant run shell worker check test lint schema

# django-tenants: migrates the public schema and every store's schema.
# Plain `migrate` would only touch one schema.
migrate:
	$(manage) migrate_schemas

migrations:
	$(manage) makemigrations

# Public tenant + first superuser (DJANGO_SUPERUSER_* in .env). Safe to rerun.
setup:
	$(manage) setup

tenant:
	$(manage) create_tenant

run:
	$(manage) runserver $(host):$(port)

shell:
	$(manage) shell

worker:
	uv run celery -A shbackend worker -l info

check:
	$(manage) check

test:
	$(manage) test

lint:
	uvx ruff check .

# Regenerate the committed SDL snapshot used by frontend GraphQL codegen.
schema:
	uv run python scripts/export_schema.py
