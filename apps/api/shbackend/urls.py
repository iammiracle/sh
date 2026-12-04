"""
shbackend URL configuration.
"""
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.decorators.csrf import csrf_exempt
from graphql_jwt.decorators import jwt_cookie

from nextview.views import routeall
from payment.views import flutterwave_webhook
from shbackend.graphql import StorefrontGraphQLView

graphql_view = jwt_cookie(StorefrontGraphQLView.as_view(graphiql=settings.DEBUG))

urlpatterns = [
    path("admin/", admin.site.urls),
    path("admin/i18n/", include("django.conf.urls.i18n")),
    path("webhooks/flutterwave/", flutterwave_webhook, name="flutterwave-webhook"),
    path("graphql/", csrf_exempt(graphql_view)),
]

if settings.DEBUG:
    from graphql_playground.views import GraphQLPlaygroundView

    urlpatterns += [
        path(
            "playground/",
            GraphQLPlaygroundView.as_view(endpoint="/graphql/"),
        ),
    ]

urlpatterns += [
    path("", include("nextview.urls")),
    path("", include("django_nextjs.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

urlpatterns += [
    # Anything page-like that matched no pattern goes to Next.js, which renders
    # its own 404 (header, footer, search) instead of Django's bare page. The
    # API, admin, media and static prefixes keep Django's behaviour because
    # they are either matched above or excluded here.
    re_path(
        r"^(?!admin(?:/|$)|graphql(?:/|$)|playground(?:/|$)|webhooks(?:/|$)"
        r"|media(?:/|$)|static(?:/|$)).*$",
        routeall,
        name="page-not-found",
    ),
]
