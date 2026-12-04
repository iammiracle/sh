"""
Development-only proxy for Next.js internals (/_next/...).

Pages are served through Django (nextview), so the browser requests Next.js's
assets, page data (/_next/data/...) and hot-reload WebSocket (/_next/hmr)
from Django. This ASGI wrapper forwards them to the right Next.js dev server:

  /store/_next/...  -> backoffice (NEXTJS_BACKOFFICE_URL)
  any other /_next/ -> storefront (NEXTJS_URL)

HTTP requests keep their status code and carry the store host in
X-Forwarded-Host (the storefront needs it to fetch that store's data).
django-nextjs's own dev proxy drops the host and turns 404s into 500s.

Only installed when DEBUG=True (see asgi.py). In a deployed setup the reverse
proxy / ingress routes these paths directly and this module is not used.
"""
import asyncio
import logging
from urllib.parse import urlparse

import aiohttp
from django.conf import settings
from websockets.asyncio.client import connect
from websockets.exceptions import ConnectionClosed

logger = logging.getLogger(__name__)

# Headers that describe a single connection and must not be forwarded.
HOP_BY_HOP = {
    "connection",
    "keep-alive",
    "proxy-authenticate",
    "proxy-authorization",
    "te",
    "trailers",
    "transfer-encoding",
    "upgrade",
}


def _target_base(path: str) -> str:
    if path.startswith("/store/"):
        return settings.NEXTJS_BACKOFFICE_URL
    return settings.NEXTJS_SETTINGS["nextjs_server_url"]


def _url(base: str, scheme: str, path: str, query: bytes) -> str:
    url = f"{scheme}://{urlparse(base).netloc}{path}"
    return f"{url}?{query.decode()}" if query else url


class NextDevProxy:
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] not in ("http", "websocket") or "/_next/" not in scope["path"]:
            return await self.app(scope, receive, send)

        base = _target_base(scope["path"])
        if scope["type"] == "http":
            return await self._http(scope, receive, send, base)
        return await self._websocket(scope, receive, send, base)

    async def _http(self, scope, receive, send, base):
        if not base:
            await self._respond(
                send, 502, b"No Next.js dev server configured for this path"
            )
            return

        body = b""
        while True:
            message = await receive()
            body += message.get("body", b"")
            if not message.get("more_body"):
                break

        headers = {}
        host = ""
        for raw_name, raw_value in scope["headers"]:
            name, value = raw_name.decode("latin-1"), raw_value.decode("latin-1")
            if name.lower() == "host":
                host = value
            elif name.lower() not in HOP_BY_HOP:
                headers[name] = value
        headers.setdefault("X-Forwarded-Host", host)

        url = _url(base, "http", scope["path"], scope.get("query_string", b""))
        try:
            async with aiohttp.ClientSession(auto_decompress=False) as session:
                async with session.request(
                    scope["method"],
                    url,
                    headers=headers,
                    data=body or None,
                    allow_redirects=False,
                ) as upstream:
                    await send(
                        {
                            "type": "http.response.start",
                            "status": upstream.status,
                            "headers": [
                                (k.encode("latin-1"), v.encode("latin-1"))
                                for k, v in upstream.headers.items()
                                if k.lower() not in HOP_BY_HOP
                            ],
                        }
                    )
                    async for chunk in upstream.content.iter_chunked(64 * 1024):
                        await send(
                            {
                                "type": "http.response.body",
                                "body": chunk,
                                "more_body": True,
                            }
                        )
                    await send({"type": "http.response.body", "body": b""})
        except aiohttp.ClientConnectionError as exc:
            logger.warning("Next.js dev proxy: cannot reach %s (%s)", url, exc)
            await self._respond(send, 502, b"Next.js dev server is not running")

    @staticmethod
    async def _respond(send, status, body):
        await send(
            {
                "type": "http.response.start",
                "status": status,
                "headers": [(b"content-type", b"text/plain; charset=utf-8")],
            }
        )
        await send({"type": "http.response.body", "body": body})

    async def _websocket(self, scope, receive, send, base):
        await receive()  # websocket.connect
        if not base:
            logger.warning(
                "Next.js HMR proxy: no dev server configured for %s", scope["path"]
            )
            await send({"type": "websocket.close"})
            return
        target = _url(base, "ws", scope["path"], scope.get("query_string", b""))

        try:
            upstream = await connect(target)
        except OSError as exc:
            logger.warning("Next.js HMR proxy: cannot reach %s (%s)", target, exc)
            await send({"type": "websocket.close"})
            return
        await send({"type": "websocket.accept"})

        async def browser_to_nextjs():
            while True:
                message = await receive()
                if message["type"] == "websocket.receive":
                    data = message.get("text")
                    await upstream.send(
                        data if data is not None else message.get("bytes")
                    )
                elif message["type"] == "websocket.disconnect":
                    return

        async def nextjs_to_browser():
            try:
                async for data in upstream:
                    key = "bytes" if isinstance(data, bytes) else "text"
                    await send({"type": "websocket.send", key: data})
            except ConnectionClosed:
                pass

        tasks = [
            asyncio.ensure_future(browser_to_nextjs()),
            asyncio.ensure_future(nextjs_to_browser()),
        ]
        try:
            await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
        finally:
            for task in tasks:
                task.cancel()
            await upstream.close()
            try:
                await send({"type": "websocket.close"})
            except Exception:  # browser already gone
                pass
