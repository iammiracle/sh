"""
Collection serializers.
"""
from typing import List

from django.db import IntegrityError
from django.utils.html import escape
from django_tenants.middleware import TenantMainMiddleware
from rest_framework import serializers

from common.imagekit import upload_image
from product.models import Collection, CollectionProduct, Product
from product.utils import get_slug
from tenant.models import Domain


class CollectionProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = CollectionProduct
        fields = "__all__"


class ListCollectionProductSerializer(serializers.ModelSerializer):
    product = serializers.SerializerMethodField(read_only=True)
    collection = serializers.SerializerMethodField(read_only=True)
    collection_product_list = serializers.ListField(write_only=True, required=True)

    class Meta:
        model = CollectionProduct
        fields = "__all__"

    def create(self, validated_data):
        collection_product_list = validated_data["collection_product_list"]
        collection_product_list_return = []
        for collection_product in collection_product_list:
            try:
                product_instance = Product.objects.get(uuid=collection_product.product)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError("Invalid product instance id") from e

            try:
                collection_instance = Collection.objects.get(
                    uuid=collection_product.collection
                )
            except Collection.DoesNotExist as e:
                raise serializers.ValidationError(
                    "Invalid collection instance id"
                ) from e

            try:
                collection_product_instance = CollectionProduct.objects.create(
                    collection=collection_instance,
                    product=product_instance,
                )
                collection_product_list_return.append(collection_product_instance)
            except IntegrityError:
                # The pair already exists; the operation is idempotent.
                continue

        return collection_product_list_return[0]


class CollectionSerializer(serializers.ModelSerializer):
    create_products = serializers.ListSerializer(
        child=serializers.UUIDField(), write_only=True, required=False
    )
    delete_products = serializers.ListSerializer(
        child=serializers.UUIDField(), write_only=True, required=False
    )

    class Meta:
        model = Collection
        exclude = ("slug",)

    def _get_domain(self):
        request = self.context.get("request")
        hostname = TenantMainMiddleware.hostname_from_request(request)
        domain = Domain.objects.select_related("tenant").get(domain=hostname)
        return domain.domain.split(".")[0]

    @staticmethod
    def validate_create_products(products: List[str]) -> List[Product]:
        product_instances = []
        for product in products:
            try:
                product_instance = Product.objects.get(uuid=product)
                product_instances.append(product_instance)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError("Invalid id") from e
        return product_instances

    @staticmethod
    def validate_delete_products(delete_products: List[str]) -> List[Product]:
        product_instances = []
        for product in delete_products:
            try:
                product_instance = Product.objects.get(uuid=product)
                product_instances.append(product_instance)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError("Invalid id") from e
        return product_instances

    def create(self, validated_data):
        name = validated_data["name"]
        validated_data["slug"] = get_slug(name, Product)
        if validated_data["description"]:
            validated_data["description"] = escape(validated_data["description"])

        if validated_data.get("background_image"):
            imagekit_fileId, imagekit_url = upload_image(
                file_name=validated_data.get("background_image").name,
                folder=f"/{self._get_domain()}/collections/",
                file_data=validated_data.get("background_image"),
            )
            validated_data["imagekit_fileId"] = imagekit_fileId
            validated_data["imagekit_url"] = imagekit_url
            del validated_data["background_image"]
        products = validated_data.pop("create_products")
        collection = super().create(validated_data)
        collection.products.set(products)
        return collection

    def update(self, instance, validated_data):
        if validated_data.get("background_image"):
            imagekit_fileId, imagekit_url = upload_image(
                file_name=validated_data.get("background_image").name,
                folder=f"/{self._get_domain()}/collections/",
                file_data=validated_data.get("background_image"),
            )
            validated_data["imagekit_fileId"] = imagekit_fileId
            validated_data["imagekit_url"] = imagekit_url
            del validated_data["background_image"]

        if validated_data.get("delete_products"):
            [instance.products.remove(x) for x in validated_data.pop("delete_products")]

        if validated_data.get("create_products", None):
            products = validated_data.pop("create_products") + list(
                instance.products.all()
            )
            instance.products.set(products)
            instance.save()

        collection = super().update(instance, validated_data)
        # if products is not None:
        #     collection.products.set(products)
        return collection
