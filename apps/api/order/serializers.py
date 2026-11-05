"""
Order serializer
"""
from rest_framework import serializers

from account.models import Customer, Address
from shipping.models import Shipping
from order.models import Order, OrderLine
from product.models import Product
from .constants import OrderStatus


class OrderSerializer(serializers.ModelSerializer):
    """
    Order serializers
    """

    class Meta:
        model = Order
        exclude = ('id', 'number', 'created_at', 'updated_at')

    order_lines = serializers.ListField(write_only=True, required=True)

    customer = serializers.UUIDField(write_only=True, required=False)
    billing_address = serializers.UUIDField(write_only=True, required=False)
    shipping_address = serializers.UUIDField(write_only=True, required=False)
    tracking_id = serializers.CharField(write_only=True, required=False)
    shipping = serializers.UUIDField(write_only=True, required=False)
    language_code = serializers.CharField(write_only=True, required=False, default='en')
    currency = serializers.CharField(write_only=True, )

    @staticmethod
    def validate_billing_address(billing_address):
        try:
            return Address.objects.get(uuid=billing_address)
        except Address.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Billing Address') from e

    @staticmethod
    def validate_shipping_address(shipping_address):
        try:
            return Address.objects.get(uuid=shipping_address)
        except Address.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Shipping Address') from e

    @staticmethod
    def validate_shipping(shipping):
        try:
            return Shipping.objects.get(uuid=shipping)
        except Shipping.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Shipping Option') from e

    @staticmethod
    def validate_customer(customer):
        """
        Validate customer
        Args:
            customer: customer id

        Returns: customer
        customer,email,first_name,last_name,phone_number
        """
        try:
            return Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError('Invalid customer id') from e

    def create(self, validated_data):
        order_lines = validated_data.pop('order_lines')
        customer = validated_data.pop('customer') if validated_data.get('customer') else None
        billing_address = validated_data.pop('billing_address') if validated_data.get('billing_address') else None
        shipping_address = validated_data.pop('shipping_address') if validated_data.get('shipping_address') else None
        shipping = validated_data.pop('shipping') if validated_data.get('shipping') else None

        try:
            order = Order.objects.create(
                customer=customer, **validated_data,
                billing_address=billing_address,
                shipping_address=shipping_address,
                shipping=shipping
            )
        except Order.DoesNotExist as e:
            raise serializers.ValidationError('Invalid order id') from e
        for order_line in order_lines:
            tax_rate = str(order_line.pop('tax_rate'))
            try:
                product = Product.objects.get(uuid=order_line.pop('product'))
                if product.qty_on_hand < 1:
                    raise serializers.ValidationError('Product out of stock') 
                
                OrderLine.objects.create(order=order,product=product,tax_rate=tax_rate,**order_line)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError('Invalid Product id') from e
        return order
    
    def update(self, instance, validated_data):
        status = validated_data.get("status")
        if status:
            if instance.status == OrderStatus.DRAFT :
                validated_data.pop("status")
                raise serializers.ValidationError('You can not change this order status') 
            elif instance.status == OrderStatus.CONFIRMED and (status == OrderStatus.RETURNED or status == OrderStatus.CANCELED):
                validated_data.pop("status")
                raise serializers.ValidationError('You can not change this order status') 

        return  super().update(instance, validated_data)
class OrderLineSerializer(serializers.ModelSerializer):
    """
    Order Line serializers
    """
    order = serializers.UUIDField(write_only=True,)
    customer = serializers.UUIDField(write_only=True, required=False)
    product = serializers.UUIDField(write_only=True, required=True)

    class Meta:
        model = OrderLine
        exclude = ('id', 'created_at')
        extra_kwargs = {'product': {'required': True}}

    @staticmethod
    def validate_customer(customer):
        """
        Validate customer
        Args:
            customer: customer id

        Returns: customer
        customer,email,first_name,last_name,phone_number
        """
        try:
            return Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError('Invalid customer id') from e

    @staticmethod
    def validate_product(product):
        """
        Validate product
        Args:
            product: product id

        Returns: product

        """
        try:
            product = Product.objects.get(uuid=product)
            if product.qty_on_hand < 1:
                    raise serializers.ValidationError('Product out of stock')
            return product
        except Product.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Product id') from e

    @staticmethod
    def validate_order(order):
        """
        Validate order
        Args:
            order: order id

        Returns: order

        """
        try:
            return Order.objects.get(uuid=order)
        except Order.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Order id') from e

    # def validate(self, attrs):
    #     order = attrs.get('order')
    #     customer = attrs.pop('customer')

    #     if customer and order.customer and order.customer != customer:
    #         raise serializers.ValidationError(
    #             {'order': 'Invalid order. Has a different customer assigned'}
    #         )
    #     if not customer and order and order.user != self.context['request'].user:
    #         raise serializers.ValidationError(
    #             {'order': 'Invalid order. Has a different user assigned'}
    #         )
        
    #     return attrs

    def create(self, validated_data):
        order = validated_data.pop('order')
        product = validated_data.pop('product')
        order_line = OrderLine.objects.filter(order=order, product=product).first()
        if order_line:
            setattr(order_line, 'quantity', validated_data.get('quantity'))
            setattr(order_line, 'price_subtotal', order_line.quantity * order_line.unit_price)

            # for key, value in validated_data.items():
            #     setattr(order_line, key, value)
            order_line.save()
            return order_line
        return OrderLine.objects.create(order=order, product=product, **validated_data)


    def update(self, instance, validated_data):
        setattr(instance, 'quantity', validated_data.get('quantity'))
        setattr(instance, 'price_subtotal', instance.quantity * instance.unit_price)
        instance.save()
        return instance
