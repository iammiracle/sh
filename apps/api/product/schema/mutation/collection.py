"""
Collection mutations.
"""
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from product.models import Collection
from product.schema.inputs import CollectionInput
from product.schema.types import CollectionType
from product.serializers import CollectionSerializer

collection_generator = MutationGenerator(
    serializer_class=CollectionSerializer,
    input_class=CollectionInput,
    output_object='collection',
    output_type=CollectionType,
    only_client=True,
    model_class=Collection,
    pk_field='uuid'
)

CreateCollection = generate_create_mutation(
    'CreateCollection',
    collection_generator,
)
UpdateCollection = generate_update_mutation(
    'UpdateCollection', collection_generator
)
DeleteCollection = generate_delete_mutation(
    'DeleteCollection', collection_generator
)
