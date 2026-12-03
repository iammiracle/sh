"""
Tenant-aware queryset and instance deletion helpers.

Copied from Django's `QuerySet.delete` / `Model.delete` internals, which use
dynamic attributes that django-stubs does not model.
"""
# pyright: reportArgumentType=false
from django.db import router

from .collector import TenantCollector


def tenant_delete_queryset(self):
    """Delete the records in the current QuerySet."""
    self._not_support_combined_queries('delete')
    assert (
        not self.query.is_sliced
    ), "Cannot use 'limit' or 'offset' with delete."

    if self.query.distinct or self.query.distinct_fields:
        raise TypeError('Cannot call delete() after .distinct().')
    if self._fields is not None:
        raise TypeError(
            "Cannot call delete() after .values() or .values_list()"
        )

    del_query = self._chain()

    # Delete is actually 2 queries - one to find related objects,
    # and one to delete. Make sure that the discovery of related
    # objects is performed on the same database as the deletion.
    del_query._for_write = True

    # Disable non-supported fields.
    del_query.query.select_for_update = False
    del_query.query.select_related = False
    del_query.query.clear_ordering(force_empty=True)

    collector = TenantCollector(using=del_query.db)
    collector.collect(del_query)
    deleted, _rows_count = collector.delete()

    # Clear the result cache, in case this QuerySet gets reused.
    self._result_cache = None
    return deleted, _rows_count


def delete_tenant_instance(self, using=None, keep_parents=False):
    using = using or router.db_for_write(self.__class__, instance=self)
    assert self.pk is not None, (
        "%s object can't be deleted because its %s attribute is set to None."
        % (self._meta.object_name, self._meta.pk.attname)
    )

    collector = TenantCollector(using=using)
    collector.collect([self], keep_parents=keep_parents)
    return collector.delete()
