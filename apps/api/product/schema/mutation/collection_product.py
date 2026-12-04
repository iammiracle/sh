"""
Collection product mutations.
"""
from typing import Any

import graphene
from django.db import IntegrityError
from graphql_jwt.decorators import login_required
from rest_framework import serializers

from account.decorators import merchant_required
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from product.models import Collection, CollectionProduct, Product
from product.schema.inputs import (
    CollectionProductInput,
    ListCollectionProductInput,
)
from product.schema.types import CollectionProductType
from product.serializers import (
    CollectionProductSerializer,
    ListCollectionProductSerializer,
)

list_collection_product_generator = MutationGenerator(
    serializer_class=ListCollectionProductSerializer,
    input_class=ListCollectionProductInput,
    output_object="list_collection_product",
    output_type=CollectionProductType,
    only_client=True,
    model_class=CollectionProduct,
    pk_field="uuid",
)

ListCreateCollectionProduct = generate_create_mutation(
    "ListCreateCollectionProduct",
    list_collection_product_generator,
)

collection_product_generator = MutationGenerator(
    serializer_class=CollectionProductSerializer,
    input_class=CollectionProductInput,
    output_object="collection_product",
    output_type=CollectionProductType,
    only_client=True,
    model_class=CollectionProduct,
    pk_field="uuid",
)

CreateCollectionProduct = generate_create_mutation(
    "CreateCollectionProduct",
    collection_product_generator,
)
UpdateCollectionProduct = generate_update_mutation(
    "UpdateCollectionProduct", collection_product_generator
)
DeleteCollectionProduct = generate_delete_mutation(
    "DeleteCollectionProduct", collection_product_generator
)


class ListCreateCollectionProductMutation(graphene.Mutation):
    class Arguments:
        collection_product_list = graphene.List(CollectionProductInput, required=True)

    list_collection_product = graphene.List(CollectionProductType)

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, **kwargs)

    @classmethod
    @merchant_required
    @login_required
    def mutate(cls, root, info, **kwargs):
        collection_product_list = kwargs["collection_product_list"]
        collection_product_list_return = []
        for collection_product in collection_product_list:
            try:
                product_instance = Product.objects.get(uuid=collection_product.product)
            except Product.DoesNotExist as e:
                raise serializers.ValidationError("Invalid product instance id") from e

            try:
                collection_instance = Collection.objects.get(
                    uuid=collection_product.collection
                )
            except Collection.DoesNotExist as e:
                raise serializers.ValidationError(
                    "Invalid collection instance id"
                ) from e

            try:
                collection_product_instance = CollectionProduct.objects.create(
                    collection=collection_instance,
                    product=product_instance,
                )
                collection_product_list_return.append(collection_product_instance)
            except IntegrityError:
                # The pair already exists; the mutation is idempotent.
                continue

        return ListCreateCollectionProductMutation(
            list_collection_product=collection_product_list_return
        )
