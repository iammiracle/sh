from django.urls import path, re_path
from django_nextjs.proxy import NextJSProxyView

from .views import routeall

# Page paths are rendered by Next.js. django-nextjs forwards the request and
# preserves the tenant host as X-Forwarded-Host.
urlpatterns = [
    path("", routeall, name="index"),
    path("products", routeall, name="products"),
    path("verify-payment", routeall, name="verify-payment"),
    path("product/<str:string>", routeall, name="product-details"),
    path("shop", routeall, name="shop"),
    path("products/<str:slug>", routeall, name="single-product"),
    path("cart", routeall, name="cart"),
    path("checkout", routeall, name="checkout"),
    path("account", routeall, name="account"),
    path("login-register", routeall, name="login-register"),
    path("order", routeall, name="order"),
    path("about", routeall, name="about"),
    path("contact", routeall, name="contact"),
    path("privacy", routeall, name="privacy"),
    path("terms", routeall, name="terms"),
    path("forgot-password", routeall, name="forgot-password"),
    path("reset-password", routeall, name="reset-password"),
    path("store", routeall, name="store"),
    path("store/auth", routeall, name="store-auth"),
    path("dashboard", routeall, name="dashboard"),
    path("store/dashboard", routeall, name="store-dashboard"),
    path("store/products", routeall, name="store-products"),
    path("store/product/edit", routeall, name="store-product-edit"),
    path("store/customers", routeall, name="store-customers"),
    path("store/customer/details", routeall, name="store-customer-details"),
    path("store/customer/edit", routeall, name="store-customer-edit"),
    path("store/categories", routeall, name="store-categories"),
    path("store/category/create", routeall, name="store-category-create"),
    path("store/category/edit", routeall, name="store-category-edit"),
    path("store/collections", routeall, name="store-collections"),
    path("store/collection/edit", routeall, name="store-collection-edit-uuid"),
    path("store/orders", routeall, name="store-orders"),
    path("store/user", routeall, name="store-user"),
    path("store/payments", routeall, name="store-payments"),
    path("store/reviews", routeall, name="store-reviews"),
    path("store/user/details", routeall, name="store-user-details"),
    path("store/settings", routeall, name="store-settings"),
    path("settings/general", routeall, name="general_setting"),
    path("store/settings/general", routeall, name="store-general-setting"),
    path("store/settings/general2", routeall, name="store-general2-setting"),

    re_path(
        r"^(?:_next|__nextjs|next|store/_next|store/__next|static-assets).*$",
        NextJSProxyView.as_view(),
    ),
    re_path(r"^favicon\.svg$", NextJSProxyView.as_view()),
]
