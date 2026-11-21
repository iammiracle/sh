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

`setup` creates the public tenant for the hostname in `DOMAIN`, and a superuser from `DJANGO_SUPERUSER_EMAIL` / `DJANGO_SUPERUSER_PASSWORD` if none exists. The superuser is a platform administrator; it is not copied into store schemas. Running it again changes nothing.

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

## Browser authentication

The GraphQL view is wrapped with `graphql_jwt.decorators.jwt_cookie`. Browser
clients receive host-only, HttpOnly `sh_access` / `sh_refresh` cookies; tokens
are not returned in JSON. Cookie-authenticated mutations must send an allowed
`Origin`: the API's own origin, or one listed in `COOKIE_AUTH_TRUSTED_ORIGINS`
(which defaults to `DEFAULT_AUTH_URL`, the onboarding app). Requests from any
other origin get `403`. This list is deliberately separate from CORS because
store subdomains are tenant-controlled. The onboarding-to-store handoff uses
the 60-second single-use auth code, so no parent-domain cookie is needed.
Logout clears both cookies, revokes the database-backed refresh token and
records the current access token in the cache until it expires; access tokens
last 15 minutes. GraphQL mutations are rate-limited from the cache
(Redis outside `DEBUG`), queries are capped at 12 fields deep and 300 fields
wide, and schema introspection is disabled when `DEBUG=False`. Behind a trusted
proxy, set `TRUST_X_FORWARDED_FOR=True` so limits key on the client address.

## GraphQL schema

`apps/api/schema.graphql` is the committed SDL snapshot used by the frontend codegen and by the
contract test in `shbackend/tests.py`. Regenerate it after changing a GraphQL type:

```bash
make schema
```

## Health Checks

- `GET /healthz/` — Liveness probe (`200 OK`, `{"status": "ok"}`). Handled before tenant resolution so container/Kubernetes probes work over `127.0.0.1` or pod IPs.
- `GET /readyz/` — Readiness probe (`200 OK` if PostgreSQL answers `SELECT 1`, else `503 Service Unavailable`).
