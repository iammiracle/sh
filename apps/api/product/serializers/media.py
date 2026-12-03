"""
Product media serializers.
"""
from django_tenants.middleware import TenantMainMiddleware
from rest_framework import serializers

from common.imagekit import upload_image
from product.models import ProductMedia
from tenant.models import Domain


def create_product_media(product_id, image, alt, domain_name, **kwargs):
    _ = ProductMedia.objects.create(
        product_id=product_id,
        alt=alt,
        **kwargs
    )
    _id, url = upload_image(
        image.name,
        f'/{domain_name}/product_images/',
        image
    )
    _.imagekit_url = url
    _.imagekit_fileId = _id
    _.save()


class ProductMediaSerializer(serializers.ModelSerializer):
    images = serializers.ListField(required=False)

    class Meta:
        model = ProductMedia
        fields = '__all__'

    def _get_domain(self):
        request = self.context.get("request")
        hostname = TenantMainMiddleware.hostname_from_request(request)
        domain = Domain.objects.select_related('tenant').get(domain=hostname)
        return domain.domain.split('.')[0]

    def create(self, validated_data):
        if validated_data.get('image'):
            image = validated_data.pop('image')

            ProductMedia.create_and_upload(
                product_id=validated_data['product'].id,
                image=image,
                domain_name=self._get_domain(),
                alt=validated_data.get('alt') or "",
                product_variant=validated_data.get('product_variant')
            )

        if validated_data.get('images'):
            images = validated_data.pop('images')
            for image in images:
                ProductMedia.create_and_upload(
                    product_id=validated_data['product'].id,
                    image=image,
                    domain_name=self._get_domain(),
                    alt=validated_data.get('alt') or "",
                    product_variant=validated_data.get('product_variant')
                )

        return super().create(validated_data)
