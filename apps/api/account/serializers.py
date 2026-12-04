"""
Account serializers
"""
from django.conf.global_settings import LANGUAGES
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django_countries.serializer_fields import CountryField
from django_tenants.utils import get_public_schema_name
from rest_framework import serializers

from account.constants import UserType
from account.models import User
from common.constants import Timezones
from common.schema import current_schema
from common.validators import ChoicesValidator
from customer.models import Address, Customer


class CustomerSerializer(serializers.ModelSerializer):
    """
    Customer serializer
    """

    class Meta:
        model = Customer
        fields = ("email", "first_name", "last_name", "phone_number", "notes")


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
            "email",
            "password",
            "first_name",
            "last_name",
            "phone_number",
            "timezone",
            "date_format",
            "nin",
            "language",
            "uuid",
            "notes",
            "customer",
        )
        extra_kwargs = {
            "password": {"write_only": True, "required": False},
            "phone_number": {"required": True},
            "uuid": {"read_only": True},
            "customer": {"read_only": True},
        }

    def get_customer(self, obj):
        # Customer rows are store-scoped (TENANT_APPS). A user who signs up on
        # the public schema has no Customer row, and the table does not exist
        # in that schema, so the query would fail.
        if current_schema() == get_public_schema_name():
            return None
        selected_customer = Customer.objects.filter(user=obj).first()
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

        except ValidationError as e:
            raise serializers.ValidationError(" ".join(e.messages)) from e

    def create(self, validated_data: dict) -> User:
        """
        Create new user
        Args:
            validated_data: input data

        Returns: new user
        """
        # If is in public is a client, else is a customer
        validated_data["user_type"] = (
            UserType.CLIENT
            if current_schema() == get_public_schema_name()
            else UserType.CUSTOMER
        )
        email = validated_data.pop("email")
        password = validated_data.pop("password")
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
            "email",
            "password",
            "first_name",
            "last_name",
            "phone_number",
            "timezone",
            "date_format",
            "nin",
            "language",
            "uuid",
            "notes",
        )
        extra_kwargs = {
            "password": {"write_only": True, "required": False},
            "email": {"required": False},
            "uuid": {"read_only": True},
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

        except ValidationError as e:
            raise serializers.ValidationError(" ".join(e.messages)) from e

    def update(self, instance: User, validated_data: dict) -> User:
        """
        Update user
        Args:
            instance: user instance
            validated_data: input data

        Returns: user update

        """
        password = validated_data.pop("password", None)
        self.instance = super().update(instance, validated_data)

        if password:
            self.instance.set_password(password)
            self.instance.save()

        return self.instance


class AddressSerializer(serializers.ModelSerializer):
    country = CountryField()
    customer = serializers.UUIDField(
        write_only=True,
    )

    class Meta:
        model = Address
        fields = (
            "street_address",
            "city",
            "postal_code",
            "country",
            "country_area",
            "phone",
            "state",
            "user",
            "customer",
            "address_line",
            "address_type",
        )

    def validate_customer(self, customer):
        try:
            customer_obj = Customer.objects.get(uuid=customer)
        except Customer.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Customer UUID") from e
        if customer_obj.user_id is not None:
            from account.decorators import is_store_merchant

            request = self.context.get("request")
            user = getattr(request, "user", None)
            store = getattr(request, "tenant", None)
            if (
                user is None
                or not user.is_authenticated
                or (
                    customer_obj.user_id != user.id
                    and not is_store_merchant(user, store)
                )
            ):
                raise serializers.ValidationError("Invalid Customer UUID")
        return customer_obj

    def create(self, validated_data):
        customer = (
            validated_data.pop("customer") if validated_data.get("customer") else None
        )
        validated_data.pop("user", None)
        request = self.context.get("request")
        request_user = getattr(request, "user", None)
        owner = (
            request_user
            if (request_user is not None and request_user.is_authenticated)
            else None
        )
        try:
            address = Address.objects.create(
                user=owner, customer=customer, **validated_data
            )
        except Address.DoesNotExist as e:
            raise serializers.ValidationError("Invalid Address UUID") from e
        return address
