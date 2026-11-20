"""
Store GraphQL inputs.
"""
import graphene
from django.utils.translation import gettext_lazy as _
from graphene_file_upload.scalars import Upload


class CreateStoreInput(graphene.InputObjectType):
    """Input for creating a new merchant store."""

    name = graphene.String(required=True, description=_("Store name"))
    country = graphene.String(description=_("Must be country code"))
    city = graphene.String()
    state = graphene.String()
    street = graphene.String()
    postal_zip_code = graphene.String()
    store_currency = graphene.String()
    business_email = graphene.String(required=False)
    phone_number = graphene.String(required=False)


class UpdateStoreInput(graphene.InputObjectType):
    """Input for updating store profile and branding settings."""

    name = graphene.String(required=False)
    business_email = graphene.String(required=False)
    phone_number = graphene.String()
    address = graphene.String()
    country = graphene.String(description=_("Must be country code"))
    city = graphene.String()
    state = graphene.String()
    street = graphene.String()
    postal_zip_code = graphene.String()
    store_currency = graphene.String()
    timezone = graphene.String()
    date_format = graphene.String()
    unit_system = graphene.String()
    default_weight_unit = graphene.String()
    tin_vat = graphene.String()
    cac_number = graphene.String()
    brand_color = graphene.String()
    opening_hour = graphene.String()
    closing_hour = graphene.String()
    homepage_texts = graphene.List(graphene.String)
    logo = Upload()
    favicon = Upload()
    homepage_banner = Upload()
    imagekit_logo_url = graphene.String()
    imagekit_favicon_url = graphene.String()
    twitter_url = graphene.String()
    linkedin_url = graphene.String()
    facebook_url = graphene.String()
    instagram_url = graphene.String()
    whatsapp_url = graphene.String()
    tiktok_url = graphene.String()
    youtube_url = graphene.String()
