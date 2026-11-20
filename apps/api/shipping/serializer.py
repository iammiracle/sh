

from rest_framework import serializers

from shipping.models import Shipping


class ShippingSerializers(serializers.ModelSerializer):

    class Meta:
        model = Shipping
        fields = '__all__'
        pk_field = 'uuid'
