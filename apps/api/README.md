# SellHustle API

Django + Graphene GraphQL API. Multi-tenant with [django-tenants](https://django-tenants.readthedocs.io): each store gets its own PostgreSQL schema, chosen from the request's hostname (`<store>.<DOMAIN>`). Background jobs (emails, ImageKit uploads) run on Celery with Redis as the broker.

To run the whole stack with Docker, or to start PostgreSQL and Redis for local development, see the [root README](../../README.md#running-locally).

## Requirements

- Python 3.15 and [uv](https://docs.astral.sh/uv/) (`brew bundle` installs both, plus `libmagic`)
- PostgreSQL 15+ (django-tenants does not work with SQLite) and Redis

## Setup

```bash
cp .env.example .env   # then fill in; every variable is explained in the file
uv sync                # creates .venv from uv.lock
make migrate           # migrate_schemas
make setup             # public tenant + first superuser
```

`setup` creates the public tenant for the hostname in `DOMAIN`, and a superuser from `DJANGO_SUPERUSER_EMAIL` / `DJANGO_SUPERUSER_PASSWORD` if none exists. Store sign-up needs that superuser: `tenant/signals.py` copies it into each new store. Running it again changes nothing.

## Commands

| Command | What it does |
|---|---|
| `make run` | Dev server on :8000 (ASGI, through Daphne) |
| `make worker` | Celery worker |
| `make migrate` | `migrate_schemas`: public schema and every store schema |
| `make migrations` | `makemigrations` |
| `make setup` | Public tenant + first superuser |
| `make shell` | Django shell |
| `make check` | Django system checks |

Use `migrate_schemas`, not `migrate`: plain `migrate` only updates one schema, so the store schemas fall behind.

## Dependencies

```bash
uv add <package>            # runtime dependency
uv add --dev <package>      # dev only (not in the Docker image)
```

Commit `pyproject.toml` and `uv.lock` together. The Docker image installs exactly what `uv.lock` says.

OS libraries can't go in `pyproject.toml`. Add them to the `Brewfile` (macOS) and the `apt-get install` lines in the `Dockerfile`.

## Fixtures

```bash
uv run python manage.py dumpdata <app_name>.<model_name> --indent 2 > fixtures/<model_name>.json
uv run python manage.py tenant_command loaddata --schema=public fixtures/<file>.json
```

`fixtures/` is excluded from the Docker image (`.dockerignore`): `admin.json` holds a user with a password hash.
