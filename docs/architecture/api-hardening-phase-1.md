# API Hardening & Production Readiness (Phase 1)

This document records the backend audit and Phase 1 fixes applied to `apps/api` as part of reviving SellHustle into a production-ready, portfolio-grade monorepo. It is structured as a **Before vs. After** engineering log.

---

## 1. Duplicate Tenant Resolution Middleware

- **Before:** `apps/api/shbackend/settings.py` registered *both* `django_tenants.middleware.main.TenantMainMiddleware` and `shbackend.middleware.TenantMiddleware` (which subclasses `TenantMainMiddleware`). Every HTTP request executed tenant lookup and PostgreSQL schema switching twice.
- **After:** Removed the duplicate `TenantMainMiddleware` entry, keeping only `shbackend.middleware.TenantMiddleware` (which enforces `tenant.is_active`).

---

## 2. Celery 5 Configuration Namespace Bug

- **Before:** `apps/api/shbackend/celery.py` called `app.config_from_object('django.conf:settings')` without `namespace='CELERY'`. In Celery 5+, uppercase Django settings (`CELERY_BROKER_URL`, `CELERY_RESULT_BACKEND`, `CELERY_TASK_SERIALIZER`) are ignored unless `namespace='CELERY'` is specified, causing workers to silently fall back to default AMQP/localhost instead of Redis.
- **After:** Updated to `app.config_from_object("django.conf:settings", namespace="CELERY")` and cleaned up legacy Python 2 `__future__` imports and commented code.

---

## 3. Static Files in Production (WhiteNoise)

- **Before:** `whitenoise` was installed in `pyproject.toml` and `collectstatic` ran in `apps/api/Dockerfile`, but `whitenoise.middleware.WhiteNoiseMiddleware` was never added to `MIDDLEWARE` and `STORAGES["staticfiles"]` was not configured. With `DEBUG=False`, Django/Daphne returned 404 for static assets (such as Django Admin CSS/JS).
- **After:** Added `whitenoise.middleware.WhiteNoiseMiddleware` immediately after `SecurityMiddleware` and configured Django 6's `STORAGES` setting with `whitenoise.storage.CompressedManifestStaticFilesStorage`.

---

## 4. Kubernetes- & Docker-Friendly Health Checks with `django-tenants`

- **The Multi-Tenancy Gotcha:** Container orchestrators (Kubernetes liveness/readiness probes, Docker `HEALTHCHECK`) call `http://127.0.0.1:8000/healthz/` or the pod's internal IP. In `django-tenants`, `TenantMiddleware` rejects any hostname not present in the `Domain` table with `404`, and Django's `SecurityMiddleware` / `CommonMiddleware` rejects IPs not in `ALLOWED_HOSTS`.
- **After:** Added `HealthCheckMiddleware` at the top of `MIDDLEWARE` in `apps/api/shbackend/middleware.py`:
  - `GET /healthz/` — Liveness probe (`200 OK`, `{"status": "ok"}`), zero database overhead.
  - `GET /readyz/` — Readiness probe (`SELECT 1` against PostgreSQL; returns `200 OK` or `503 Service Unavailable`).
  - Added a stdlib-only `HEALTHCHECK` in `apps/api/Dockerfile` (no `curl` required in the slim runtime image).

---

## 5. Fixing the `AuthCheckIat` GraphQL Middleware

- **Before:** In `apps/api/shbackend/middleware.py`, `AuthCheckIat` checked `is_anonymous` *after* `JSONWebTokenMiddleware` had already authenticated `request.user`—meaning the check was skipped on authenticated requests. Worse, Graphene middleware runs on **every field resolver**, so when triggered it executed `User.objects.get(email=email)` repeatedly per GraphQL query (an N+1 database query bug) without error handling.
- **After:** Refactored `AuthCheckIat` to cache verification on `context._jwt_iat_checked` (at most once per HTTP request), use the already-authenticated `context.user` (zero extra DB queries), and safely guard token decoding.

---

## 6. Securing Production Defaults & Gating Debug Routes

- **URLs (`apps/api/shbackend/urls.py`):**
  - Gated GraphiQL (`graphiql=settings.DEBUG`) and `/playground/` behind `settings.DEBUG`.
  - Removed the publicly exposed `/email` route that rendered an internal password-reset email template to any caller.
- **Settings (`apps/api/shbackend/settings.py`):**
  - Added `CSRF_TRUSTED_ORIGINS` and `not DEBUG` HTTPS hardening (`SECURE_PROXY_SSL_HEADER`, `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE`, `SECURE_HSTS_SECONDS`, `SECURE_CONTENT_TYPE_NOSNIFF`).
  - Fixed `EMAIL_PORT` parsing (`env.int`) and made `EMAIL_BACKEND` default to Django's `console.EmailBackend` when `DEBUG=True` so new contributors can run the stack locally without SMTP credentials.
  - Added Twelve-Factor stdout `LOGGING` configuration and optional `SENTRY_DSN` initialization (Django + Celery integrations).
  - Removed the unused `django_heroku` import.
- **Defensive Tenant Provisioning (`apps/api/tenant/signals.py`):**
  - Replaced `User.objects.filter(is_superuser=True).first().id` with an explicit `RuntimeError` if `manage.py setup` has not been run yet.

---

## 7. Public-Repository Hygiene

Removed tracked sensitive and legacy files before making the repository public:
- `apps/api/fixtures/admin.json` — contained a PBKDF2 password hash (superseded by `manage.py setup`).
- `apps/api/insomnia.json` — contained 2022 test credentials, personal emails, and CSRF cookies.
- `apps/api/Procfile` — unused Heroku process file (replaced by `Dockerfile` + `docker-compose.yml`).
- `apps/api/common/flw.py` — empty 0-byte leftover file.
- `apps/api/db.sqlite3` — untracked local SQLite file (added `*.sqlite3` and `.venv/` to `apps/api/.gitignore`).
