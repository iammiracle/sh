"""
Development-only WebSocket proxy for Next.js hot reload (HMR).

Pages are served through Django (nextview), so the browser opens Next.js's HMR
WebSocket (/_next/hmr, or /store/_next/hmr for the dashboard) against Django.
Django itself only speaks HTTP, so this ASGI wrapper forwards those WebSockets
to the right Next.js dev server:

  /store/_next/...  -> dashboard  (NEXTJS_DASHBOARD_URL)
  any other /_next/ -> storefront (NEXTJS_URL)

Only installed when DEBUG=True (see asgi.py). In a deployed setup the reverse
proxy / ingress routes these paths directly and this module is not used.
"""
import asyncio
import logging
from urllib.parse import urlparse

from django.conf import settings
from websockets.asyncio.client import connect
from websockets.exceptions import ConnectionClosed

logger = logging.getLogger(__name__)


def _ws_url(http_url: str, path: str, query: bytes) -> str:
    netloc = urlparse(http_url).netloc
    url = f'ws://{netloc}{path}'
    return f'{url}?{query.decode()}' if query else url


class NextDevWebSocketProxy:
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope['type'] != 'websocket' or '/_next/' not in scope['path']:
            return await self.app(scope, receive, send)

        target_base = (
            settings.NEXTJS_DASHBOARD_URL
            if scope['path'].startswith('/store/')
            else settings.NEXTJS_SETTINGS['nextjs_server_url']
        )
        await receive()  # websocket.connect
        if not target_base:
            logger.warning('Next.js HMR proxy: no dev server configured for %s', scope['path'])
            await send({'type': 'websocket.close'})
            return
        target = _ws_url(target_base, scope['path'], scope.get('query_string', b''))

        try:
            upstream = await connect(target)
        except OSError as exc:
            logger.warning('Next.js HMR proxy: cannot reach %s (%s)', target, exc)
            await send({'type': 'websocket.close'})
            return
        await send({'type': 'websocket.accept'})

        async def browser_to_nextjs():
            while True:
                message = await receive()
                if message['type'] == 'websocket.receive':
                    data = message.get('text')
                    await upstream.send(data if data is not None else message.get('bytes'))
                elif message['type'] == 'websocket.disconnect':
                    return

        async def nextjs_to_browser():
            try:
                async for data in upstream:
                    key = 'bytes' if isinstance(data, bytes) else 'text'
                    await send({'type': 'websocket.send', key: data})
            except ConnectionClosed:
                pass

        tasks = [asyncio.ensure_future(browser_to_nextjs()), asyncio.ensure_future(nextjs_to_browser())]
        try:
            await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
        finally:
            for task in tasks:
                task.cancel()
            await upstream.close()
            try:
                await send({'type': 'websocket.close'})
            except Exception:  # browser already gone
                pass
