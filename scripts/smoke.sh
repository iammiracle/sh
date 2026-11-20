#!/usr/bin/env bash
# Smoke-test a running Compose stack. It checks the public health endpoints and
# the two Node services that are intentionally not published to the host.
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

check_body() {
  local name="$1" body="$2"
  printf '%-14s %s\n' "$name" "$body"
}

check_url marketing "${MARKETING_URL}/healthz"
check_url auth "${AUTH_URL}/healthz"
check_url api "${API_URL}/healthz"
check_url api-ready "${API_URL}/readyz"
check_body storefront "$(docker compose exec -T storefront wget -qO- http://127.0.0.1:3000/api/healthz)"
check_body backoffice "$(docker compose exec -T backoffice wget -qO- http://127.0.0.1:3000/store/api/healthz)"

echo "smoke: ok"
