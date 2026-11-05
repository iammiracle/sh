"""
Tenant input
"""
import graphene

from graphene_file_upload.scalars import Upload

from django.utils.translation import gettext_lazy as _

class CreateStoreInput(graphene.InputObjectType):
    """
    Create Site Info Input
    """
    business_name = graphene.String(required=False)
    country = graphene.String(description=_('Must be country code'))
    city = graphene.String()
    state = graphene.String()
    street = graphene.String()
    postal_zip_code = graphene.String()
    store_currency = graphene.String()
    business_email = graphene.String(required=False)
    phone_number = graphene.String(required=False)



class UpdateStoreInput(graphene.InputObjectType):
    twitter_url = graphene.String()
    linkedIn_url = graphene.String()
    facebook_url  = graphene.String()
    instagram_url = graphene.String()
    whatsapp_url = graphene.String()
    tiktok_url = graphene.String()
    youtube_url = graphene.String()
    brand_color = graphene.String()
    homepage_banner = Upload()
    opening_hour = graphene.String()
    closing_hour = graphene.String()
    homepage_texts = graphene.List(graphene.String)
    business_name = graphene.String(required=False)
    business_email = graphene.String(required=False)
    logo = Upload()
    favicon = Upload()
    tin_vat = graphene.String()
    cac_number = graphene.String()
    phone_number = graphene.String()
    timezone = graphene.String()
    date_format = graphene.String()
    country = graphene.String(description=_('Must be country code'))
    city = graphene.String()
    state = graphene.String()
    street = graphene.String()
    postal_zip_code = graphene.String()
    store_currency = graphene.String()
    unit_system = graphene.String()
    default_weight_unit = graphene.String()
    province = graphene.String()
    suite_apartment = graphene.String()
    imagekit_logo_url = graphene.String()
    imagekit_favicon_url = graphene.String()