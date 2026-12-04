### BUILD IMAGE ###
FROM python:3.15-slim AS build

ENV UV_COMPILE_BYTECODE=1 \
    UV_FROZEN=1 \
    UV_LINK_MODE=copy \
    UV_PROJECT_ENVIRONMENT=/venv \
    UV_PYTHON_DOWNLOADS=never

COPY --from=ghcr.io/astral-sh/uv:0.13.7 /uv /usr/local/bin/uv

# gcc for autobahn, which has no Python 3.15 wheel on ARM.
RUN apt-get update \
    && apt-get install -y --no-install-recommends build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Dependencies only: lock + pyproject are mounted, not copied.
# Editing a .py file won't bust this layer.
RUN --mount=type=cache,target=/root/.cache/uv \
    --mount=type=bind,source=uv.lock,target=uv.lock \
    --mount=type=bind,source=pyproject.toml,target=pyproject.toml \
    uv sync --no-dev

# packages ship their own tests, they never run in prod
RUN find /venv -type d -name tests -prune -exec rm -rf {} +


### RUNTIME IMAGE ###
FROM python:3.15-slim AS runtime

# Needed by python-magic at runtime.
RUN apt-get update \
    && apt-get install -y --no-install-recommends libmagic1 \
    && rm -rf /var/lib/apt/lists/*

ENV PATH="/venv/bin:$PATH" \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Non-root user: created early because it almost never changes.
RUN useradd --create-home --uid 1000 app

WORKDIR /app

# copy the finished venv from stage 1. no uv, no compilers, no cache.
COPY --from=build --chown=app:app /venv /venv

COPY --chown=app:app . .

# settings.py needs ~20 env vars just to import. .env.example has
# harmless placeholders, so mount it as .env for this one step only.
# DEBUG=False on the command line wins over the file (django-environ
# doesn't overwrite variables that are already set).
RUN --mount=type=bind,source=.env.example,target=/app/.env \
    DEBUG=False \
    SECRET_KEY=collectstatic-build-only-placeholder-key-00000000 \
    ALLOWED_HOSTS=localhost \
    DEFAULT_AUTH_URL=https://localhost \
    CORS_ALLOWED_ORIGINS= \
    PHONE_VERIFICATION_BACKEND=twilio \
    python manage.py collectstatic --noinput \
    && chown -R app:app /app/staticfiles

# Local image uploads (used when ImageKit is not configured) land in
# MEDIA_ROOT. Create it with the right owner so a mounted volume is writable.
RUN mkdir -p /app/media && chown app:app /app/media


USER app

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/healthz/', timeout=3)"]

# Daphne is already a dependency. Must bind 0.0.0.0, not 127.0.0.1,
# or nothing outside the container can reach it.
CMD ["daphne", "-b", "0.0.0.0", "-p", "8000", "shbackend.asgi:application"]
