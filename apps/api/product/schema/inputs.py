"""
Product Input
"""
import graphene

from django.utils.translation import gettext_lazy as _

from graphene_file_upload.scalars import Upload

from common.inputs import MeasurementInput
from seo.schema.inputs import SEOInput
from sh_config.schema.inputs import ModelWithMetadataInput, SortableInput


class CategoryInput(ModelWithMetadataInput, SEOInput, graphene.InputObjectType):
    name = graphene.String(description=_('This is required'))
    description = graphene.String()
    parent = graphene.ID()
    image = Upload()
    image_alt = graphene.String()


class PriceListInput(graphene.InputObjectType):
    name = graphene.String(description=_('This is required'))
    is_active = graphene.Boolean(default_value=False)
    currency_code = graphene.String(description=_('This is required'))
    default_country = graphene.String()


class ProductInput(ModelWithMetadataInput, SEOInput, graphene.InputObjectType):
    name = graphene.String(description=_('This is required'))
    description = graphene.String()
    category = graphene.ID()
    charge_taxes = graphene.Boolean(default_value=True)
    rating = graphene.Float()
    price = graphene.Float()
    type = graphene.String(description=_('This is required'))
    image = Upload()
    product_media = graphene.List(Upload)
    unit = graphene.String()
    image_alt = graphene.String()
    search_document = graphene.String()
    currency_code = graphene.String(description=_('This is required'))
    sku = graphene.String()
    stock = graphene.Int()
    tags = graphene.List(graphene.String)
    collections = graphene.List(graphene.UUID,required=False)
    


class CollectionProductInput(SortableInput, graphene.InputObjectType):
    collection = graphene.ID(description=_('This is required'))
    product = graphene.ID(description=_('This is required'))
    products = graphene.List(graphene.ID,required=True)


class CollectionInput(
    SEOInput, ModelWithMetadataInput, graphene.InputObjectType
):
    name = graphene.String(required=True, description=_('This is required'))
    create_products = graphene.List(graphene.UUID)
    delete_products = graphene.List(graphene.UUID)
    background_image = Upload()
    background_image_alt = graphene.String()
    description = graphene.String()
    bg_color = graphene.String()


class ProductMediaInput(SortableInput, graphene.InputObjectType):
    product = graphene.ID()
    product_variant = graphene.ID()
    image = Upload()
    images = graphene.List(Upload)
    alt = graphene.String()
    type = graphene.String()


class AttributeInput(graphene.InputObjectType):
    name = graphene.String(required=True)


class AttributeValueInput(graphene.InputObjectType):
    attribute = graphene.ID()
    value = graphene.String(required=True)


class ProductAttributeLineInput(graphene.InputObjectType):
    product = graphene.ID()
    attribute_values = graphene.List(
        graphene.NonNull(graphene.ID)
    )


class ProductVariantInput(graphene.InputObjectType):
    product = graphene.ID()
    attribute_values = graphene.List(
        graphene.NonNull(graphene.ID)
    )
    extra_price = graphene.Float()

class ProductRateInput(graphene.InputObjectType):
    product = graphene.UUID(required=True)
    customer = graphene.UUID(required=True)
    comment = graphene.String()
    rate = graphene.Int()
    
class CollectionProductInput(graphene.InputObjectType):
    product = graphene.UUID(required=True)
    collection = graphene.UUID(required=True)

class ListCollectionProductInput(graphene.InputObjectType):
    collection_product_list = graphene.List(CollectionProductInput,required=True)