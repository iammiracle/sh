# from django.core.paginator import Paginator
#
#
# def common_pagination(objects, page=1, per_page=20) -> dict:
#     """
#     @param objects: Ordered QuerySet Object (Any)
#     @param page: required page of pagination
#     @param per_page: number of objects per page
#     @return: custom dict: for graphene pagination type
#     """
#     paginator = Paginator(objects, per_page)
#
#     result = paginator.page(page)
#
#     return {
#         "page": page,
#         "pages": paginator.num_pages,
#         "has_next": result.has_next(),
#         "has_prev": result.has_previous(),
#         "objects": result.object_list,
#         "total_objects": len(objects) if type(objects) == list else objects.count(),
#     }
