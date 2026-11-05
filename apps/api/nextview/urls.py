from django.urls import path
from .views import *

from django.urls import re_path

from django_nextjs.proxy import NextJSProxyView

# only in dev environment

urlpatterns = [
    path("", routeall, name="index"),
    path("products", routeall, name="products"),
    path("verify-payment", routeall, name="verify-payment"),
    path("product/<str:sting>", routeall, name="product-details"),
    path("shop", routeall, name="shop"),
    path("products/<str:slug>", routeall, name="single-product"),
    path("cart", routeall, name="cart"),
    path("checkout", routeall, name="checkout"),
    path("account", routeall, name="account"),
    path("login-register", routeall, name="login-register"),
    path("password/reset/<str:string>/<str:token>", routeall, name="password-rest"),

    path("account", routeall, name="customer-account"),
    path("store", routeall, name="store"),
    path("store/auth/<str:uuid>", routeall, name="store-auth-redirect"),
    path("auth/<str:uuid>", routeall, name="auth-redirect"),
    path("dashboard", routeall, name="dashboard"),
    path("store/dashboard", routeall, name="store-dashboard"),
    path("store/products", routeall, name="store-products"),
    path("store/product/edit", routeall, name="store-product-edit"),
    # path("store/product/edit", routeall, name="store-product-edit/uuid"),
    path("store/customers", routeall, name="store-customers"),
    path("store/customer/details", routeall, name="store-customer-details"),
    path("store/customer/edit", routeall, name="store-customer-details"),

    path("store/categories", routeall, name="store-categories"),
    path("store/category/create", routeall, name="store-category-create"),
    path("store/category/edit", routeall, name="store-category-edit"),

    path("store/collections", routeall, name="store-collections"),
    path("store/collection/edit", routeall, name="store-collection-edit-uuid"),

    path("store/orders", routeall, name="store-orders"),
    path("store/user", routeall, name="store-user"),
    path("store/payments", routeall, name="store-payments"),
    path("store/reviews", routeall, name="store-reviews"),
    path("store/user", routeall, name="store-user"),
    path("store/user/details", routeall, name="store-user-details"),
    path("store/settings", routeall, name="store-settings"),
    path("settings/general", routeall, name="general_setting"),
    path("store/settings/general", routeall, name="store-general-setting"),
    path("store/settings/general2", routeall, name="store-general2-setting"),
    path("store/auth/login", routeall, name="store-auth-login"),
    path("store/auth/<str:token>", routeall, name="auth-token"),

    re_path(r"^(?:_next|__nextjs|next|store/_next|store/__next|static-assets).*$", NextJSProxyView.as_view())
]

