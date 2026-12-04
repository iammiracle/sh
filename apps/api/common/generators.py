"""
Common generators
"""
from typing import Callable

import graphene

from common.data_classes import MutationGenerator
from common.mutation import (
    BaseClientCreateMutation,
    BaseClientDeleteMutation,
    BaseClientUpdateMutation,
    BaseCreateMutation,
    BaseCustomerCreateMutation,
    BaseCustomerDeleteMutation,
    BaseCustomerUpdateMutation,
    BaseDeleteMutation,
    BaseLoggedCreateMutation,
    BaseLoggedDeleteMutation,
    BaseLoggedUpdateMutation,
    BaseUpdateMutation,
)


def generate_create_mutation(
    mutation_name: str,
    mutation_generator: MutationGenerator,
    override_functions: dict | None = None,
):
    if override_functions is None:
        override_functions = {}

    class MutationArgument:
        input = mutation_generator.input_class(required=True)

    def handle_success(cls, serializer):
        obj = serializer.save()
        success_kwargs = {"ok": True, mutation_generator.output_object: obj}
        return cls(**success_kwargs)

    attributes = {
        "Arguments": MutationArgument,
        "serializer_class": mutation_generator.serializer_class,
        "handle_success": classmethod(handle_success),
        mutation_generator.output_object: graphene.Field(
            mutation_generator.output_type
        ),
        **override_functions,
    }
    base_class = BaseCreateMutation
    if mutation_generator.only_customer:
        base_class = BaseCustomerCreateMutation

    if mutation_generator.only_client:
        base_class = BaseClientCreateMutation
    if mutation_generator.only_logged:
        base_class = BaseLoggedCreateMutation

    return type(mutation_name, (base_class,), attributes)


def generate_update_mutation(
    mutation_name: str,
    mutation_generator: MutationGenerator,
    object_validation: Callable | None = None,
):
    if mutation_generator.pk_field == "uuid":
        pk_arguments = {"uuid": graphene.UUID(required=True)}
    else:  # For id
        pk_arguments = {"id": graphene.ID(required=True)}

    MutationArgument = type(
        "MutationArgument",
        (),
        {
            **pk_arguments,
            "input": mutation_generator.input_class(required=True),
        },
    )

    def handle_success(cls, serializer):
        obj = serializer.save()
        success_kwargs = {"ok": True, mutation_generator.output_object: obj}
        return cls(**success_kwargs)

    attributes = {
        "Arguments": MutationArgument,
        "serializer_class": mutation_generator.serializer_class,
        "handle_success": classmethod(handle_success),
        "model": mutation_generator.model_class,
        mutation_generator.output_object: graphene.Field(
            mutation_generator.output_type
        ),
    }
    if object_validation:
        attributes["object_validation"] = object_validation

    base_class = BaseUpdateMutation
    if mutation_generator.only_customer:
        base_class = BaseCustomerUpdateMutation

    if mutation_generator.only_client:
        base_class = BaseClientUpdateMutation

    if mutation_generator.only_logged:
        base_class = BaseLoggedUpdateMutation

    return type(mutation_name, (base_class,), attributes)


def generate_delete_mutation(
    mutation_name: str,
    mutation_generator: MutationGenerator,
    object_validation: Callable | None = None,
):
    """
    Create delete mutation class based on BaseDeleteMutation
    Args:
        mutation_name: mutation name as string
        mutation_generator: mutation generator
        object_validation: class method function with cls, info and obj as args

    Returns: Mutation

    """

    if mutation_generator.pk_field == "uuid":
        pk_arguments = {"uuid": graphene.UUID(required=True)}
    else:  # For id
        pk_arguments = {"id": graphene.ID(required=True)}

    MutationArgument = type("MutationArgument", (), pk_arguments)

    attributes = {
        "Arguments": MutationArgument,
        "model": mutation_generator.model_class,
    }

    if object_validation:
        attributes["object_validation"] = object_validation

    base_class = BaseDeleteMutation
    if mutation_generator.only_customer:
        base_class = BaseCustomerDeleteMutation

    if mutation_generator.only_client:
        base_class = BaseClientDeleteMutation

    if mutation_generator.only_logged:
        base_class = BaseLoggedDeleteMutation

    return type(mutation_name, (base_class,), attributes)
