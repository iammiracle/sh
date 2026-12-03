"""
Category and price list serializers.
"""
from django.utils.html import escape
from django_tenants.middleware import TenantMainMiddleware
from rest_framework import serializers

from common.imagekit import upload_image
from product.models import Category, PriceList
from product.utils import get_slug
from tenant.models import Domain


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        exclude = ('slug',)

    def _get_domain(self):
        request = self.context.get("request")
        hostname = TenantMainMiddleware.hostname_from_request(request)
        domain = Domain.objects.select_related('tenant').get(domain=hostname)
        return domain.domain.split('.')[0]

    def create(self, validated_data):
        name = validated_data['name']
        validated_data['slug'] = get_slug(name, Category)
        if validated_data['description']:
            validated_data['description'] = escape(
                validated_data['description']
            )

        if validated_data.get('image'):
            imagekit_fileId, imagekit_url = upload_image(
                file_name=validated_data.get('image').name,
                folder=f"/{self._get_domain()}/category/",
                file_data=validated_data.get('image'),
            )
            validated_data['imagekit_fileId'] = imagekit_fileId
            validated_data['imagekit_url'] = imagekit_url
            del validated_data['image']

        return super().create(validated_data)

    def update(self, instance, validated_data):
        if validated_data.get('image'):
            imagekit_fileId, imagekit_url = upload_image(
                file_name=validated_data.get('image').name,
                folder=f"/{self._get_domain()}/category/",
                file_data=validated_data.get('image'),
            )
            validated_data['imagekit_fileId'] = imagekit_fileId
            validated_data['imagekit_url'] = imagekit_url
            del validated_data['image']
        return super().update(instance, validated_data)


class PriceListSerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceList
        exclude = ('slug',)

    def create(self, validated_data):
        name = validated_data['name']
        validated_data['slug'] = get_slug(name, PriceList)

        return super().create(validated_data)
