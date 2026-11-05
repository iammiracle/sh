
from functools import reduce
from typing import List

from django.db.models import Count, QuerySet
from django.utils.html import escape
from measurement.measures import Weight
from shipping.models import Shipping
from rest_framework import serializers


class ShippingSerializers(serializers.ModelSerializer):

    class Meta:
        model = Shipping
        fields = '__all__'
        pk_field = 'uuid'
