"""
Tenant serializer
"""
import requests
import json
from django_countries.serializer_fields import CountryField
from rest_framework import serializers

from common.constants import Timezones, countries_enum
from common.validators import ChoicesValidator
from tenant.models import Tenant, Domain, Store
from tenant.utils import get_public_domain
from common.imagekit import upload_image
from django.template.defaultfilters import slugify


class StoreSerializer(serializers.ModelSerializer):

    timezone = serializers.CharField(required=False, allow_null=True, validators=[ChoicesValidator(Timezones.choices)])
    country = serializers.CharField(required=False, allow_null=True, validators=[ChoicesValidator(countries_enum)])
    logo = serializers.FileField(required=False, allow_null=True)
    favicon = serializers.FileField(required=False, allow_null=True)
    homepage_banner = serializers.FileField(required=False, allow_null=True)

    class Meta:
        model = Store
        fields = '__all__'
        extra_kwargs = {'tenant': {'required': False}}

    def create(self, validated_data: dict) -> Store:
        sub_tenant_domain = slugify(validated_data.get('business_name'))

        try:
            tenant = Tenant.objects.get(schema_name=self.context['request'].tenant, user=self.context['request'].user)
        except Tenant.DoesNotExist:
            with Tenant(schema_name='public'):
                tenant = Tenant.objects.create(
                    schema_name=sub_tenant_domain,
                    business_name=validated_data.get('business_name'),
                    user=self.context['request'].user)
                Domain.objects.create(domain=f'{sub_tenant_domain}.{get_public_domain()}', tenant=tenant, is_primary=True)

        try:
            Store.objects.filter(tenant=tenant).update(**validated_data)
            return Store.objects.get(tenant=tenant)
        except Store.DoesNotExist:
            return Store.objects.create(tenant=tenant, **validated_data, user=self.context['request'].user)


    def update(self, instance: Store, validated_data: dict) -> Store:
        if validated_data.get('favicon'):
            self.favicon_upload(instance.tenant, validated_data)
            del validated_data['favicon']
        if validated_data.get('logo'):
            self.logo_upload(instance.tenant, validated_data)
            del validated_data['logo']
        if validated_data.get('homepage_banner'):
            self.homepage_banner_upload(instance.tenant, validated_data)
            del validated_data['homepage_banner']
        return super().update(instance, validated_data)

    def logo_upload(self, tenant, validated_data):
        imagekit_fileId, imagekit_url = upload_image(
            file_name=validated_data.get('logo').name,
            folder=f"/{tenant}/",
            file_data=validated_data.get('logo')
        )
        validated_data['imagekit_logo_url'] = imagekit_url

    def favicon_upload(self, tenant, validated_data):
        imagekit_fileId, imagekit_url = upload_image(
            file_name=validated_data.get('favicon').name,
            folder=f"/{tenant}/",
            file_data=validated_data.get('favicon')
        )
        validated_data['imagekit_favicon_url'] = imagekit_url

    def homepage_banner_upload(self, tenant, validated_data):
        imagekit_fileId, imagekit_url = upload_image(
            file_name=validated_data.get('homepage_banner').name,
            folder=f"/{tenant}/",
            file_data=validated_data.get('homepage_banner')
        )
        validated_data['homepage_banner_imagekit_url'] = imagekit_url
