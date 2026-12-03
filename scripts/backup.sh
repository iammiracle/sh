#!/usr/bin/env bash
# Dump the whole SellHustle database (every tenant schema) to a file.
# Usage: scripts/backup.sh        (or: pnpm backup)
set -euo pipefail

cd "$(dirname "$0")/.."

backup_dir="${BACKUP_DIR:-./backups}"
timestamp="$(date -u +%Y%m%dT%H%M%SZ)"
file="${backup_dir}/sellhustle-${timestamp}.dump"

mkdir -p "${backup_dir}"

# pg_dump runs inside the db container, so the host needs no psql client.
docker compose exec -T db sh -c \
  'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom' > "${file}"

if [ ! -s "${file}" ]; then
  echo "backup failed: ${file} is empty" >&2
  rm -f "${file}"
  exit 1
fi

echo "wrote ${file}"
