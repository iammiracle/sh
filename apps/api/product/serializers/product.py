"""
Product serializer.
"""
from typing import List

from django.utils.html import escape
from django_tenants.middleware import TenantMainMiddleware
from rest_framework import serializers

from product.models import Collection, Product, ProductMedia, Tag
from product.utils import get_slug
from tenant.models import Domain


class ProductSerializer(serializers.ModelSerializer):
    collections = serializers.ListSerializer(
        child=serializers.UUIDField(), write_only=True, required=False
    )
    tags = serializers.ListSerializer(
        child=serializers.CharField(), write_only=Tag, required=False
    )
    product_media = serializers.ListField(required=False)

    class Meta:
        model = Product
        exclude = ("slug",)

    @staticmethod
    def validate_collections(collections: List[str]) -> List[Collection]:
        collections_ = []
        for collection in collections:
            try:
                collection_instance = Collection.objects.get(uuid=collection)
            except Collection.DoesNotExist:
                raise serializers.ValidationError("Unknown collection") from None
            collections_.append(collection_instance)
        return collections_

    @staticmethod
    def validate_tags(tags: List[str]) -> List[Tag]:
        tags_instances = []
        for tag in tags:
            try:
                tag_instance = Tag.objects.get(tag__iexact=tag)
            except Tag.DoesNotExist:
                tag_instance = Tag.objects.create(tag=tag)
            tags_instances.append(tag_instance)
        return tags_instances

    def _get_domain(self):
        request = self.context.get("request")
        hostname = TenantMainMiddleware.hostname_from_request(request)
        domain = Domain.objects.select_related("tenant").get(domain=hostname)
        return domain.domain.split(".")[0]

    def create(self, validated_data):
        collections = (
            validated_data.pop("collections")
            if validated_data.get("collections")
            else []
        )
        tags = validated_data.pop("tags", [])
        name = validated_data["name"]
        validated_data["slug"] = get_slug(name, Product)
        if validated_data["description"]:
            validated_data["description"] = escape(validated_data["description"])

        try:
            product_media = validated_data.pop("product_media")
        except KeyError:
            product_media = []

        product: Product = super().create(validated_data)

        for media in product_media:
            ProductMedia.create_and_upload(
                product_id=product.id,
                image=media,
                domain_name=self._get_domain(),
                alt=validated_data.get("image_alt") or "",
                type=product.type,
            )

        product.tags.set(tags)
        for collection in collections:
            collection.products.set([product, *collection.products.all()])
            collection.save()
        return product

    def update(self, instance, validated_data):
        collections = (
            validated_data.pop("collections")
            if validated_data.get("collections")
            else []
        )
        tags = validated_data.pop("tags", [])
        name = validated_data.get("name", instance.name)
        if not name:
            validated_data["slug"] = get_slug(name, Product)
        if description := validated_data.get("description"):
            validated_data["description"] = escape(description)

        try:
            product_media = validated_data.pop("product_media")
        except KeyError:
            product_media = []

        product: Product = super().update(instance, validated_data)
        product.tags.set(tags)

        for collection in collections:
            collection.products.set([product, *collection.products.all()])
            collection.save()

        for media in product_media:
            ProductMedia.create_and_upload(
                product_id=product.id,
                image=media,
                domain_name=self._get_domain(),
                alt=validated_data.get("image_alt") or "",
                type=validated_data.get("type") or product.type,
            )

        return product
