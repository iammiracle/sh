from django_nextjs.render import render_nextjs_page


async def routeall(request, *args, **kwargs):
    """Proxy the page to the Next.js server (NEXTJS_URL) and return its HTML.

    django-nextjs 3.x only offers an async renderer, so the view is async too.
    The store's host is passed on as X-Forwarded-Host: Next.js renders the page
    server-side and must ask the API for *this* store's data.
    """
    return await render_nextjs_page(
        request, headers={"X-Forwarded-Host": request.get_host()}
    )
