"""
Order utils
"""
from dataclasses import dataclass
from typing import List, Set, Union

from order.constants import OrderStatus


@dataclass
class DiscountInfo:
    # sale: Union["Sale", "Voucher"]
    # channel_listings: Dict[str, "SaleChannelListing"]
    product_ids: Union[List[int], Set[int]]
    category_ids: Union[List[int], Set[int]]
    # collection_ids: Union[List[int], Set[int]]
    # variants_ids: Union[List[int], Set[int]]


def get_product_count(products: list) -> list:
    count = {}
    for item in products:
        entry = count.get(item)
        count[item] = {
            "count": (entry["count"] if entry else 0) + 1,
            "product": item,
        }
    return sorted(count.values(), key=lambda x: x["count"], reverse=True)

def get_order_statics(orders) -> dict:

    return dict(
        confirmed = orders.filter(status=OrderStatus.CONFIRMED).count(),
        delivered = orders.filter(status=OrderStatus.DELIVERED).count(),
        cancelled = orders.filter(status=OrderStatus.CANCELED).count()
    )
