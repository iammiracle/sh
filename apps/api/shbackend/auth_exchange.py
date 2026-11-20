"""
Short-lived, single-use authorization exchange codes for cross-subdomain
SSO handoff between apps/auth (accounts.sellhustle.com) and merchant
backoffice subdomains (<store>.sellhustle.com/store/auth#<code>).

This prevents long-lived refresh tokens from ever appearing in URLs,
browser history, Referer headers, or reverse-proxy access logs.
"""
import secrets

from django.core.cache import cache

AUTH_CODE_PREFIX = "sh:auth_exchange:"
AUTH_CODE_TTL_SECONDS = 60


def issue_auth_code(user_id: int) -> str:
    """Create a 60-second, single-use exchange code bound to `user_id`."""
    code = secrets.token_urlsafe(32)
    cache.set(
        f"{AUTH_CODE_PREFIX}{code}",
        {"user_id": user_id},
        timeout=AUTH_CODE_TTL_SECONDS,
    )
    return code


def consume_auth_code(code: str) -> int | None:
    """
    Atomically consume an exchange code and return the bound `user_id`,
    or None if the code is missing, expired, or already used.
    """
    if not code:
        return None

    key = f"{AUTH_CODE_PREFIX}{code}"
    lock_key = f"{key}:consume-lock"

    # cache.add() is atomic. Only one concurrent exchange can take the lock;
    # the others see the code as already consumed instead of both reading it.
    if not cache.add(lock_key, "1", timeout=5):
        return None
    try:
        payload = cache.get(key)
        if payload is None:
            return None
        cache.delete(key)
        return payload.get("user_id")
    finally:
        cache.delete(lock_key)
