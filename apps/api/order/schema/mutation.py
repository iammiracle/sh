"""
Order & OrderLine mutations with strict ownership and merchant checks.
"""
import graphene

from account.decorators import is_store_merchant
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_delete_mutation,
    generate_update_mutation,
)
from order.models import Order, OrderLine
from order.serializers import OrderLineSerializer, OrderSerializer

from .inputs import OrderInput, OrderLineInput
from .types import OrderLineType, OrderType

order_create_generator = MutationGenerator(
    serializer_class=OrderSerializer,
    input_class=OrderInput,
    output_object="order",
    output_type=OrderType,
    model_class=Order,
    pk_field="uuid",
)

order_write_generator = MutationGenerator(
    serializer_class=OrderSerializer,
    input_class=OrderInput,
    output_object="order",
    output_type=OrderType,
    model_class=Order,
    pk_field="uuid",
    # Guest checkout uses the unguessable order UUID as its session
    # capability; authenticated users are checked against ownership below.
)


def get_order_serializer_kwargs(info, input):
    if info.context.user.is_authenticated:
        input["user"] = info.context.user.id
    return {"data": input, "context": {"request": info.context}}


def order_object_validation(cls, info, obj):
    # A guest order has no user; its UUID is the guest session capability.
    if obj.user_id is None:
        return
    if (
        not is_store_merchant(
            info.context.user, getattr(info.context, "tenant", None)
        )
        and obj.user != info.context.user
    ):
        raise PermissionError("This order does not belong to the user")


def order_line_object_validation(cls, info, obj):
    if obj.order.user_id is None:
        return
    if (
        not is_store_merchant(
            info.context.user, getattr(info.context, "tenant", None)
        )
        and obj.order.user != info.context.user
    ):
        raise PermissionError("This order line does not belong to the user")


CreateOrder = generate_create_mutation(
    "CreateOrder",
    order_create_generator,
    override_functions={
        "get_serializer_kwargs": staticmethod(get_order_serializer_kwargs)
    },
)

UpdateOrder = generate_update_mutation(
    "UpdateOrder",
    order_write_generator,
    object_validation=classmethod(order_object_validation),
)

DeleteOrder = generate_delete_mutation(
    "DeleteOrder",
    mutation_generator=order_write_generator,
    object_validation=classmethod(order_object_validation),
)


order_line_create_generator = MutationGenerator(
    serializer_class=OrderLineSerializer,
    model_class=OrderLine,
    input_class=OrderLineInput,
    output_object="order_line",
    output_type=OrderLineType,
    pk_field="uuid",
    # Guests continue the cart session with the order UUID capability;
    # authenticated users are checked in OrderLineSerializer.validate_order.
)

order_line_write_generator = MutationGenerator(
    serializer_class=OrderLineSerializer,
    model_class=OrderLine,
    input_class=OrderLineInput,
    output_object="order_line",
    output_type=OrderLineType,
    pk_field="uuid",
)

CreateOrderLine = generate_create_mutation(
    "CreateOrderLine",
    order_line_create_generator,
)

UpdateOrderLine = generate_update_mutation(
    "UpdateOrderLine",
    order_line_write_generator,
    object_validation=classmethod(order_line_object_validation),
)

DeleteOrderLine = generate_delete_mutation(
    "DeleteOrderLine",
    mutation_generator=order_line_write_generator,
    object_validation=classmethod(order_line_object_validation),
)


class OrderMutation(graphene.ObjectType):
    create_order = CreateOrder.Field()
    update_order = UpdateOrder.Field()
    delete_order = DeleteOrder.Field()
    create_order_line = CreateOrderLine.Field()
    update_order_line = UpdateOrderLine.Field()
    delete_order_line = DeleteOrderLine.Field()
