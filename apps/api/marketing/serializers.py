"""
Marketing serializer
"""
from rest_framework import serializers

from product.models import Product

from .models import EmailSubscribers, StockNotification


class EmailSubscribesSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(required=True)

    class Meta:
        model = EmailSubscribers
        fields = '__all__'


class StockNotificationSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(required=True)
    product = serializers.UUIDField(write_only=True, required=True)

    def validate_product(self, product):
        try:
            return Product.objects.get(uuid=product)
        except Product.DoesNotExist:
            raise serializers.ValidationError("Unknown product") from None

    class Meta:
        model = StockNotification
        fields = '__all__'
