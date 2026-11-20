"""
shbackend URL configuration.
"""
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from django.views.decorators.csrf import csrf_exempt
from graphene_file_upload.django import FileUploadGraphQLView
from graphql_jwt.decorators import jwt_cookie

from payment.views import flutterwave_webhook

graphql_view = jwt_cookie(
    FileUploadGraphQLView.as_view(graphiql=settings.DEBUG)
)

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
