### BUILD IMAGE ###
FROM python:3.15-slim AS build

ENV DJANGO_SETTINGS_MODULE=   \
    PATH="/venv/bin:$PATH" \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_CACHE_DIR=/app/.cache/uv \
    UV_COMPILE_BYTECODE=1 \
    UV_FROZEN=1 \
    UV_LINK_MODE=copy \
    UV_NO_MANAGED_PYTHON=1 \
    UV_PROJECT_ENVIRONMENT=/venv \
    UV_PYTHON_DOWNLOADS=never \
    UV_REQUIRE_HASHES=1 \
    UV_VERIFY_HASHES=1 \
    VIRTUAL_ENV=/venv

# Pinned: same uv on every build
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

# autobahn (needed by daphne) has no Python 3.15 wheel for Linux ARM yet,
# so it compiles from source and needs gcc. Build stage only.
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


### RUNTIME IMAGE ###
FROM python:3.15-slim AS runtime

# python-magic (used by django-versatileimagefield) loads the libmagic
# C library at runtime, and slim images don't include it.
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
    DEBUG=False python manage.py collectstatic --noinput \
    && chown -R app:app /app/staticfiles


USER app

ARG PORT=8000

EXPOSE ${PORT}

# Daphne is already a dependency. Must bind 0.0.0.0, not 127.0.0.1,
# or nothing outside the container can reach it.
CMD ["daphne", "-b", "0.0.0.0", "-p", "8000", "shbackend.asgi:application"]
