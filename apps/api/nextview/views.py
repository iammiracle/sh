from django.shortcuts import render

# Create your views here.
from django_nextjs.render import render_nextjs_page_sync


def routeall(request, *args, **kwargs):
    return render_nextjs_page_sync(request)
