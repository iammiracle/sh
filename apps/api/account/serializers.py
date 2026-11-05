"""
Account serializers
"""
from django.conf.global_settings import LANGUAGES
from django.db import connection
from django.utils.translation import gettext_lazy as _
from django.contrib.auth.password_validation import validate_password

from django_tenants.utils import get_public_schema_name

from rest_framework import serializers
from rest_framework.validators import UniqueValidator

from account.models import User, Address, Customer
from account.constants import UserType
from django_countries.serializer_fields import CountryField

from account.utils import set_new_password_in_all_tenants
from common.constants import Timezones
from common.validators import ChoicesValidator


class CustomerSerializer(serializers.ModelSerializer):
    """
    Customer serializer
    """
    class Meta:
        model = Customer
        fields = ('email', 'first_name', 'last_name', 'phone_number', 'notes')


class CreateUserSerializer(serializers.ModelSerializer):
    """
    User serializer
    """

    customer = serializers.SerializerMethodField(read_only=True)
    # customers = CustomerSerializer(many=False, read_only=True,source='user.customer_set')
    # customer = serializers.ModelField(read_only=True,model_field=Customer)


    timezone = serializers.CharField(
        required=False,
        allow_null=True,
        validators=[ChoicesValidator(Timezones.choices)],
    )
    language = serializers.CharField(
        required=False,
        allow_null=True,
        validators=[ChoicesValidator(LANGUAGES)],
    )

    class Meta:
        model = User
        fields = (
            'email',
            'password',
            'first_name',
            'last_name',
            'phone_number',
            'timezone',
            'date_format',
            'nin',
            'language',
            'uuid',
            'notes',
            'customer'
        )
        extra_kwargs = {
            'password': {'write_only': True, 'required': False},
            'phone_number': {'required': True},
            'uuid': {'read_only': True},
            'customer': {'read_only': True},
        }

    def get_customer(self,obj):
        selected_customer = Customer.objects.filter(user__email=obj).first()
        return selected_customer.uuid if selected_customer else None

    @staticmethod
    def validate_password(password):
        """
        Validate if the password is correct
        :param password: password input
        :return: password
        """
        try:
            validate_password(password)

            return password

        except Exception as e:

            raise serializers.ValidationError(' '.join(e.messages)) from e

    def create(self, validated_data: dict) -> User:
        """
        Create new user
        Args:
            validated_data: input data

        Returns: new user
        """
        # If is in public is a client, else is a customer
        validated_data['user_type'] = (
            UserType.CLIENT
            if connection.schema_name == get_public_schema_name()
            else UserType.CUSTOMER
        )
        email = validated_data.pop('email')
        password = validated_data.pop('password')
        return User.objects.create_user(
            email=email, password=password, **validated_data
        )


class UpdateUserSerializer(serializers.ModelSerializer):
    """
    User serializer
    """

    timezone = serializers.CharField(
        required=False,
        allow_null=True,
        validators=[ChoicesValidator(Timezones.choices)],
    )
    language = serializers.CharField(
        required=False,
        allow_null=True,
        validators=[ChoicesValidator(LANGUAGES)],
    )

    class Meta:
        model = User
        fields = (
            'email',
            'password',
            'first_name',
            'last_name',
            'phone_number',
            'timezone',
            'date_format',
            'nin',
            'language',
            'uuid',
            'notes',
        )
        extra_kwargs = {
            'password': {'write_only': True, 'required': False},
            'email': {'required': False},
            'uuid': {'read_only': True},
        }

    @staticmethod
    def validate_password(password):
        """
        Validate if the password is correct
        :param password: password input
        :return: password
        """
        try:
            validate_password(password)

            return password

        except Exception as e:

            raise serializers.ValidationError(' '.join(e.messages)) from e

    def update(self, instance: User, validated_data: dict) -> User:
        """
        Update user
        Args:
            instance: user instance
            validated_data: input data

        Returns: user update

        """
        password = validated_data.pop('password', None)
        self.instance = super().update(instance, validated_data)

        if password:
            self.instance.set_password(password)
            self.instance.save()
            set_new_password_in_all_tenants(
                self.instance, password, connection.schema_name
            )

        return self.instance


class AddressSerializer(serializers.ModelSerializer):
    country = CountryField()
    customer = serializers.UUIDField(write_only=True, )

    class Meta:
        model = Address
        fields = (
            'street_address',
            'city',
            'postal_code',
            'country',
            'country_area',
            'phone',
            'state',
            'user',
            'customer',
            'address_line',
            'address_type'
        )

    @staticmethod
    def validate_customer(customer):
        try:
            return Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Customer UUID') from e

    def create(self, validated_data):
        customer = validated_data.pop('customer') if validated_data.get('customer') else None
        try:
            address = Address.objects.create(
                customer=customer, **validated_data)
        except Address.DoesNotExist as e:
            raise serializers.ValidationError('Invalid Address UUID') from e
        return address