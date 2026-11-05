from django_nextjs.render import render_nextjs_page


async def routeall(request, *args, **kwargs):
    """Proxy the page to the Next.js server (NEXTJS_URL) and return its HTML.

    django-nextjs 3.x only offers an async renderer, so the view is async too.
    """
    return await render_nextjs_page(request)
