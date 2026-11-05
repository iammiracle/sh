"""
Order query sets
"""
from django.db import models
from django.db.models import Exists, OuterRef, F

from order.constants import OrderStatus
from payment.models import Payment


class OrderQueryset(models.QuerySet):

    # def confirmed(self):
    #     """Return orders that aren't draft or unconfirmed."""
    #     return self.exclude(
    #         status__in=[OrderStatus.DRAFT]
    #     )
    #
    # def non_draft(self):
    #     """Return orders that aren't draft."""
    #     return self.exclude(status=OrderStatus.DRAFT)
    #
    # def drafts(self):
    #     """Return draft orders."""
    #     return self.filter(status=OrderStatus.DRAFT)
    #
    # def ready_to_fulfill(self):
    #     """Return orders that can be fulfilled.
    #     Orders ready to fulfill are fully paid but unfulfilled (or partially
    #     fulfilled).
    #     """
    #     statuses = {OrderStatus.DRAFT, OrderStatus.CONFIRMED}
    #     payments = Payment.objects.filter(is_active=True).values("id")
    #     return self.filter(
    #         Exists(payments.filter(order_id=OuterRef("id"))),
    #         status__in=statuses,
    #         total_gross_amount__lte=F("total_paid_amount"),
    #     )

    def ready_to_confirm(self):
        """Return unconfirmed orders."""
        return self.filter(status=OrderStatus.DRAFT)


class OrderLineQueryset(models.QuerySet):
    def digital(self):
        """Return lines with digital products."""
        for line in self.all():
            if line.is_digital:
                yield line

    def physical(self):
        """Return lines with physical products."""
        for line in self.all():
            if not line.is_digital:
                yield line
