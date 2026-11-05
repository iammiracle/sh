"""shbackend URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from django.conf.urls.static import static

from graphene_file_upload.django import FileUploadGraphQLView
from graphql_playground.views import GraphQLPlaygroundView

from django.views.generic import TemplateView


urlpatterns = [
    path('admin/', admin.site.urls),
    path('admin/i18n/', include('django.conf.urls.i18n')),
    path('graphql/', csrf_exempt(FileUploadGraphQLView.as_view(graphiql=True))),
    path(
        'playground/',
        GraphQLPlaygroundView.as_view(endpoint='/graphql/'),
    ),
    path('', include('nextview.urls')),
    path("", include("django_nextjs.urls")),
    path('email', TemplateView.as_view(template_name='mail/account/reset_password_sucess.html')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
