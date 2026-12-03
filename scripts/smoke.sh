#!/usr/bin/env bash
# Smoke-test a running Compose stack from the host: this exercises the
# published ports, which the in-container healthchecks cannot prove.
set -euo pipefail

API_URL="${API_URL:-http://localhost:8000}"
MARKETING_URL="${MARKETING_URL:-http://localhost:3000}"
AUTH_URL="${AUTH_URL:-http://localhost:3001}"

check_url() {
  local name="$1" url="$2"
  local body
  body="$(curl -fsS --max-time 5 "$url")"
  printf '%-14s %s\n' "$name" "$body"
}

check_url marketing "${MARKETING_URL}/healthz"
check_url auth "${AUTH_URL}/healthz"
check_url api "${API_URL}/healthz"
check_url api-ready "${API_URL}/readyz"

echo "smoke: ok"
