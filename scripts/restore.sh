#!/usr/bin/env bash
# Restore a dump created by scripts/backup.sh.
# This DROPS and recreates the database, so it requires --yes.
# Usage: scripts/restore.sh <dump-file> --yes
set -euo pipefail

cd "$(dirname "$0")/.."

file="${1:-}"
confirm="${2:-}"

if [ -z "${file}" ] || [ ! -f "${file}" ]; then
  echo "usage: $0 <dump-file> --yes" >&2
  exit 1
fi

if [ "${confirm}" != "--yes" ]; then
  echo "This drops and recreates the database. Re-run with --yes." >&2
  exit 1
fi

echo "stopping api and worker so the database has no clients"
docker compose stop api worker

echo "dropping and recreating the database"
docker compose exec -T db sh -c \
  'dropdb -U "$POSTGRES_USER" --if-exists "$POSTGRES_DB" && createdb -U "$POSTGRES_USER" "$POSTGRES_DB"'

echo "restoring ${file}"
docker compose exec -T db sh -c \
  'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner --no-privileges' < "${file}"

echo "starting api and worker"
docker compose start api worker

echo "restored ${file}"
