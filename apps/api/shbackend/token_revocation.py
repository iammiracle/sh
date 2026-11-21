"""
Short-lived access-token revocation for logout.

Access JWTs are stateless, so logout records the current token hash in the
cache until the token's own expiry. Every GraphQL request checks that cache
once. Refresh tokens are revoked in the database separately.
"""
import hashlib
import time

from django.conf import settings
from django.core.cache import cache
from graphql_jwt.utils import get_http_authorization, jwt_decode

CACHE_PREFIX = "revoked-access:"


def access_token(request) -> str | None:
    return get_http_authorization(request) or request.COOKIES.get(
        settings.GRAPHQL_JWT["JWT_COOKIE_NAME"]
    )


def _key(token: str) -> str:
    return f"{CACHE_PREFIX}{hashlib.sha256(token.encode()).hexdigest()}"


def revoke_access_token(request) -> None:
    token = access_token(request)
    if not token:
        return
    try:
        payload = jwt_decode(token)
        ttl = max(1, int(payload["exp"] - time.time()))
        cache.set(_key(token), "1", timeout=ttl)
    except Exception:
        # An invalid or already-expired token is not usable anyway.
        return


def is_access_token_revoked(request) -> bool:
    token = access_token(request)
    if not token:
        return False
    return cache.get(_key(token)) is not None
