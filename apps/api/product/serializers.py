"""
Product serializers
"""
from functools import reduce
from typing import List

from django.db import IntegrityError
from django.db.models import Count
from django.db.models.query_utils import Q
from django.utils.html import escape
from django_tenants.middleware import TenantMainMiddleware
from rest_framework import serializers

from common.imagekit import upload_image
from customer.models import Customer
from order.constants import OrderStatus
from order.models import OrderLine
from product.models import (
    Attribute,
    AttributeValue,
    Category,
    Collection,
    CollectionProduct,
    PriceList,
    Product,
    ProductAttributeLine,
    ProductMedia,
    ProductRate,
    ProductVariant,
    Tag,
)
from product.utils import (
    get_slug,
    get_values_combination,
)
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
        exclude = ('slug',)

    @staticmethod
    def validate_collections(collections: List[str]) -> List[Collection]:
        collections_ = []
        for collection in collections:
            try:
                collection_instance = Collection.objects.get(uuid=collection)
            except Collection.DoesNotExist:
                raise ""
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
        domain = Domain.objects.select_related('tenant').get(domain=hostname)
        return domain.domain.split('.')[0]

    def create(self, validated_data):
        collections = validated_data.pop('collections') if validated_data.get('collections') else []
        tags = validated_data.pop('tags', [])
        name = validated_data['name']
        validated_data['slug'] = get_slug(name, Product)
        if validated_data['description']:
            validated_data['description'] = escape(
                validated_data['description']
            )

        try:
            product_media = validated_data.pop('product_media')
        except KeyError:
            product_media = []


        product: Product = super().create(validated_data)

        for media in product_media:
            ProductMedia.create_and_upload(
                product_id=product.id,
                image=media,
                domain_name=self._get_domain(),
                alt=validated_data.get('image_alt') or "",
                type=product.type,
            )

        product.tags.set(tags)
        for collection in collections:
            collection.products.set([product,*collection.products.all()])
            collection.save()
        return product

    def update(self, instance, validated_data):
        collections = validated_data.pop('collections') if validated_data.get('collections') else []
        tags = validated_data.pop('tags', [])
        name = validated_data.get('name', instance.name)
        if not name:
            validated_data['slug'] = get_slug(name, Product)
        if description := validated_data.get('description'):
            validated_data['description'] = escape(description)

        try:
            product_media = validated_data.pop('product_media')
        except KeyError:
            product_media = []

        product: Product = super().update(instance, validated_data)
        product.tags.set(tags)

        for collection in collections:
            collection.products.set([product,*collection.products.all()])
            collection.save()

        for media in product_media:
            ProductMedia.create_and_upload(
                product_id=product.id,
                image=media,
                domain_name=self._get_domain(),
                alt=validated_data.get('image_alt') or "",
                type=validated_data.get('type') or product.type,
            )

        return product


class CollectionProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = CollectionProduct
        fields = '__all__'

class ListCollectionProductSerializer(serializers.ModelSerializer):
    product = serializers.SerializerMethodField(read_only=True)
    collection = serializers.SerializerMethodField(read_only=True)
    collection_product_list = serializers.ListField(write_only=True, required=True)
    class Meta:
        model = CollectionProduct
        fields = '__all__'


    def create(self, validated_data):
        collection_product_list = validated_data["collection_product_list"]
        collection_product_list_return = []
        for collection_product in collection_product_list:
            try:
                product_instance = Product.objects.get(uuid=collection_product.product)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError('Invalid product instance id') from e

            try:
                collection_instance = Collection.objects.get(uuid=collection_product.collection)
            except Collection.DoesNotExist as e:
                raise serializers.ValidationError('Invalid collection instance id') from e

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
        exclude = ('slug', )

    def _get_domain(self):
        request = self.context.get("request")
        hostname = TenantMainMiddleware.hostname_from_request(request)
        domain = Domain.objects.select_related('tenant').get(domain=hostname)
        return domain.domain.split('.')[0]

    @staticmethod
    def validate_create_products(products: List[str]) -> List[Product]:
        product_instances = []
        for product in products:
            try:
                product_instance = Product.objects.get(uuid=product)
                product_instances.append(product_instance)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError('Invalid id') from e
        return product_instances

    @staticmethod
    def validate_delete_products(delete_products: List[str]) -> List[Product]:
        product_instances = []
        for product in delete_products:
            try:
                product_instance = Product.objects.get(uuid=product)
                product_instances.append(product_instance)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError('Invalid id') from e
        return product_instances


    def create(self, validated_data):
        name = validated_data['name']
        validated_data['slug'] = get_slug(name, Product)
        if validated_data['description']:
            validated_data['description'] = escape(
                validated_data['description']
            )

        if validated_data.get('background_image'):
            imagekit_fileId, imagekit_url = upload_image(
                file_name=validated_data.get('background_image').name,
                folder=f"/{self._get_domain()}/collections/",
                file_data=validated_data.get('background_image'),
            )
            validated_data['imagekit_fileId'] = imagekit_fileId
            validated_data['imagekit_url'] = imagekit_url
            del validated_data['background_image']
        products = validated_data.pop('create_products')
        collection = super().create(validated_data)
        collection.products.set(products)
        return collection

    def update(self, instance, validated_data):
        if validated_data.get('background_image'):
            imagekit_fileId, imagekit_url = upload_image(
                file_name=validated_data.get('background_image').name,
                folder=f"/{self._get_domain()}/collections/",
                file_data=validated_data.get('background_image'),
            )
            validated_data['imagekit_fileId'] = imagekit_fileId
            validated_data['imagekit_url'] = imagekit_url
            del validated_data['background_image']

        if validated_data.get('delete_products'):
                [instance.products.remove(x) for x in validated_data.pop('delete_products') ]

        if validated_data.get('create_products',None):
            products = validated_data.pop('create_products') + list(instance.products.all())
            instance.products.set(products)
            instance.save()

        collection = super().update(instance, validated_data)
        # if products is not None:
        #     collection.products.set(products)
        return collection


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


class AttributeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attribute
        fields = '__all__'


class AttributeValueSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttributeValue
        fields = '__all__'


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = '__all__'
        extra_kwargs = {'attribute_values': {'required': True}}

    @staticmethod
    def validate_attribute_values(
            attribute_values: List[ProductVariant],
    ) -> List[ProductVariant]:
        ids = list(map(lambda value: value.id, attribute_values))
        qs = (
            AttributeValue.objects.filter(id__in=ids)
            .values('attribute_id')
            .annotate(ctn=Count('attribute_id'))
        )
        if qs.filter(ctn__gt=1).exists():
            raise serializers.ValidationError(
                'Values must be from different attributes'
            )

        return attribute_values


class ProductAttributeLineSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductAttributeLine
        fields = '__all__'
        extra_kwargs = {'attribute_values': {'required': True}}

    def create(self, validated_data: dict) -> ProductAttributeLine:
        attribute_line: ProductAttributeLine = super().create(validated_data)
        combination_of_values = get_values_combination(
            attribute_line.attribute_values.all()
        )
        for values in combination_of_values:
            product_variant = ProductVariant.objects.create(
                product_id=attribute_line.product_id,
                attribute_line=attribute_line,
            )
            product_variant.attribute_values.set(values)
        return attribute_line

    def update(
            self, instance: ProductAttributeLine, validated_data: dict
    ) -> ProductAttributeLine:
        old_combination_of_values = set(
            get_values_combination(instance.attribute_values.all())
        )
        instance: ProductAttributeLine = super().update(
            instance, validated_data
        )
        new_combination_of_values = set(
            get_values_combination(instance.attribute_values.all())
        )
        removed_values = old_combination_of_values - new_combination_of_values
        created_product_variants = instance.productvariant_set.all()
        for values in removed_values:
            product_variant_tmp = created_product_variants.annotate(
                cnt=Count('attribute_values')
            ).filter(cnt=len(values))
            to_delete = reduce(
                lambda qs, pk: qs.filter(attribute_values=pk),
                values,
                product_variant_tmp,
            )

            to_delete.delete()

        new_values = new_combination_of_values - old_combination_of_values
        for values in new_values:
            product_variant = ProductVariant.objects.create(
                product_id=instance.product_id, attribute_line=instance
            )
            product_variant.attribute_values.set(values)

        return instance
class ProductRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductRate
        exclude = ('id',)

    customer = serializers.UUIDField(write_only=True, required=True)
    product = serializers.UUIDField(write_only=True, required=True)

    @staticmethod
    def validate_product(product) -> Product:
        try:
            product_instance = Product.objects.get(uuid=product)
        except Product.DoesNotExist as e:
            raise serializers.ValidationError('Invalid id') from e
        return product_instance

    def validate_customer(self, customer) -> Customer:
        try:
            customer_instance = Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError('Invalid id') from e
        from account.decorators import is_store_merchant

        request = self.context.get("request")
        user = getattr(request, "user", None)
        store = getattr(request, "tenant", None)
        if (
            user is None
            or not user.is_authenticated
            or (
                customer_instance.user_id != user.id
                and not is_store_merchant(user, store)
            )
        ):
            raise serializers.ValidationError('Invalid id')
        return customer_instance

    def create(self, validated_data):
        if validated_data.get("comment"):
            validated_data["comment"] = escape(validated_data.get("comment"))
        try:
            product_rate = ProductRate.objects.get(customer=validated_data.get("customer"), product=validated_data.get("product"))
            product_rate.rate = validated_data.get("rate") or product_rate.rate
            product_rate.comment = validated_data.get("comment") or product_rate.comment
            product_rate.save()
            return product_rate
        except ProductRate.DoesNotExist:
            has_purchased = OrderLine.objects.filter(
                ~Q(order__status=OrderStatus.DRAFT),
                product=validated_data.get("product"),
                order__customer=validated_data.get("customer"),
            ).exists()
            if not has_purchased:
                raise serializers.ValidationError("Can't rate this product")
            return super().create(validated_data)
