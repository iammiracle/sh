"""
Attribute and variant serializers.
"""
from functools import reduce
from typing import List, cast

from django.db.models import Count
from rest_framework import serializers

from product.models import (
    Attribute,
    AttributeValue,
    ProductAttributeLine,
    ProductVariant,
)
from product.utils import get_values_combination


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
        instance = cast(
            ProductAttributeLine, super().update(instance, validated_data)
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
