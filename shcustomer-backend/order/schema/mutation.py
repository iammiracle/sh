"""
Order mutation
"""
import graphene

from account.constants import UserType
from common.data_classes import MutationGenerator
from common.generators import (
    generate_create_mutation,
    generate_update_mutation,
    generate_delete_mutation,
)

from order.serializers import (
    OrderSerializer,
    OrderLineSerializer,
)
from order.models import Order, OrderLine

from .inputs import OrderInput, OrderLineInput
from .types import OrderType, OrderLineType

order_generator = MutationGenerator(
    serializer_class=OrderSerializer,
    input_class=OrderInput,
    output_object='order',
    output_type=OrderType,
    model_class=Order,
    pk_field='uuid',
)


def get_order_serializer_kwargs(info, input):
    if info.context.user.is_authenticated:
        input['user'] = info.context.user.id
    return {'data': input, 'context': {'request': info.context}}


def object_validation(cls, info, obj):
    if (
        info.context.user.user_type != UserType.CLIENT
        and obj.user != info.context.user
    ):
        raise Exception('This order not belongs to user')


CreateOrder = generate_create_mutation(
    'CreateOrder',
    order_generator,
    override_functions={
        'get_serializer_kwargs': staticmethod(get_order_serializer_kwargs)
    },
)

UpdateOrder = generate_update_mutation(
    'UpdateOrder', order_generator
)

# UpdateOrder = generate_update_mutation(
#     'UpdateOrder', order_generator, classmethod(object_validation)
# )


DeleteOrder = generate_delete_mutation(
    'DeleteOrder',
    mutation_generator=order_generator,
    object_validation=classmethod(object_validation),
)


order_line_generator = MutationGenerator(
    serializer_class=OrderLineSerializer,
    model_class=OrderLine,
    input_class=OrderLineInput,
    output_object='order_line',
    output_type=OrderLineType,
    pk_field='uuid',
)


CreateOrderLine = generate_create_mutation(
    'CreateOrderLine', order_line_generator,
)


UpdateOrderLine = generate_update_mutation(
    'UpdateOrderLine', order_line_generator
)

DeleteOrderLine = generate_delete_mutation(
    'DeleteOrderLine', mutation_generator=order_line_generator
)


class OrderMutation(graphene.ObjectType):
    create_order = CreateOrder.Field()
    update_order = UpdateOrder.Field()
    delete_order = DeleteOrder.Field()
    create_order_line = CreateOrderLine.Field()
    update_order_line = UpdateOrderLine.Field()
    delete_order_line = DeleteOrderLine.Field()

