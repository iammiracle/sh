"""
Store serializer.
"""
from django.db import IntegrityError, transaction
from django.template.defaultfilters import slugify
from django_tenants.utils import get_public_schema_name, schema_context
from rest_framework import serializers

from common.constants import Timezones, countries_enum
from common.imagekit import upload_image
from common.validators import ChoicesValidator
from tenant.models import Domain, Store, StoreMembership
from tenant.utils import get_public_domain

# Subdomains that would collide with platform services or email/DNS records.
RESERVED_SUBDOMAINS = {
    "admin",
    "api",
    "app",
    "auth",
    "dashboard",
    "mail",
    "marketing",
    "static",
    "store",
    "storefront",
    "www",
}


class StoreSerializer(serializers.ModelSerializer):
    timezone = serializers.CharField(
        required=False,
        allow_null=True,
        validators=[ChoicesValidator(Timezones.choices)],
    )
    country = serializers.CharField(
        required=False,
        allow_null=True,
        validators=[ChoicesValidator(countries_enum)],
    )
    logo = serializers.FileField(required=False, allow_null=True)
    favicon = serializers.FileField(required=False, allow_null=True)
    homepage_banner = serializers.FileField(required=False, allow_null=True)

    class Meta:
        model = Store
        fields = "__all__"
        # The tenant identity and ownership are set by the server. In
        # particular, a staff member must never be able to move a store to
        # another owner or rename its PostgreSQL schema.
        read_only_fields = ("schema_name", "owner")

    @transaction.atomic
    def create(self, validated_data: dict) -> Store:
        user = self.context["request"].user
        name = validated_data.get("name")
        if not name:
            raise serializers.ValidationError({"name": "Store name is required."})

        subdomain = slugify(name)
        if not subdomain:
            raise serializers.ValidationError(
                {"name": "Store name must contain alphanumeric characters."}
            )
        if len(subdomain) > 63:
            raise serializers.ValidationError(
                {"name": "Store name is too long for a subdomain."}
            )
        if subdomain.lower() in RESERVED_SUBDOMAINS:
            raise serializers.ValidationError(
                {"name": "This store name is reserved. Choose another one."}
            )

        # Pop non-model upload fields if supplied on creation
        validated_data.pop("logo", None)
        validated_data.pop("favicon", None)
        validated_data.pop("homepage_banner", None)

        with schema_context(get_public_schema_name()):
            if Store.objects.filter(schema_name__iexact=subdomain).exists():
                raise serializers.ValidationError(
                    {"name": "A store with this name already exists."}
                )

            domain_name = f"{subdomain}.{get_public_domain()}"
            if Domain.objects.filter(domain__iexact=domain_name).exists():
                raise serializers.ValidationError(
                    {"name": "A store with this name already exists."}
                )

            try:
                store = Store.objects.create(
                    schema_name=subdomain,
                    owner=user,
                    **validated_data,
                )
                Domain.objects.create(
                    domain=domain_name,
                    tenant=store,
                    is_primary=True,
                )
                StoreMembership.objects.create(
                    store=store,
                    user=user,
                    role=StoreMembership.Role.OWNER,
                )
            except IntegrityError as exc:
                raise serializers.ValidationError(
                    {"name": "A store with this name already exists."}
                ) from exc

        return store

    def update(self, instance: Store, validated_data: dict) -> Store:
        if validated_data.get("favicon"):
            self._upload_asset(
                instance.schema_name,
                validated_data.pop("favicon"),
                validated_data,
                "imagekit_favicon_url",
            )
        if validated_data.get("logo"):
            self._upload_asset(
                instance.schema_name,
                validated_data.pop("logo"),
                validated_data,
                "imagekit_logo_url",
            )
        if validated_data.get("homepage_banner"):
            self._upload_asset(
                instance.schema_name,
                validated_data.pop("homepage_banner"),
                validated_data,
                "homepage_banner_imagekit_url",
            )
        return super().update(instance, validated_data)

    @staticmethod
    def _upload_asset(
        schema_name: str, file_obj, validated_data: dict, target_field: str
    ):
        _, imagekit_url = upload_image(
            file_name=file_obj.name,
            folder=f"/{schema_name}/",
            file_data=file_obj,
        )
        validated_data[target_field] = imagekit_url
