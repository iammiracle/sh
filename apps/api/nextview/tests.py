from django.test import SimpleTestCase
from django.urls import resolve
from django_nextjs.proxy import NextJSProxyView

from .views import routeall


def _view_func(path):
    """Resolve a URL and return the view callable, unwrapping class views."""
    return resolve(path).func.view_class  # pyright: ignore[reportFunctionMemberAccess]


class StorefrontRouteTests(SimpleTestCase):
    """Every storefront page must be proxied instead of hitting Django's 404."""

    def test_storefront_pages_resolve_to_the_next_proxy(self):
        for path in (
            "/",
            "/products",
            "/products/example-product",
            "/cart",
            "/checkout",
            "/account",
            "/login-register",
            "/verify-payment",
            "/order",
            "/about",
            "/contact",
            "/privacy",
            "/terms",
        ):
            with self.subTest(path=path):
                self.assertEqual(resolve(path).func, routeall)

    def test_public_favicon_is_proxied(self):
        self.assertEqual(_view_func("/favicon.svg"), NextJSProxyView)

    def test_backoffice_pages_still_resolve_to_the_next_proxy(self):
        # Every page under apps/backoffice/pages, prefixed with the app's
        # basePath (/store). A missing pattern here means a Django 404 instead
        # of the Next.js page.
        for path in (
            "/store",
            "/store/auth",
            "/store/dashboard",
            "/store/products",
            "/store/product/create",
            "/store/product/edit",
            "/store/customers",
            "/store/customer/create",
            "/store/customer/details",
            "/store/customer/edit",
            "/store/categories",
            "/store/category/create",
            "/store/category/edit",
            "/store/collections",
            "/store/collection/create",
            "/store/collection/edit",
            "/store/orders",
            "/store/order/details",
            "/store/user",
            "/store/user/details",
            "/store/settings",
            "/store/settings/general",
            "/store/settings/shipping",
        ):
            with self.subTest(path=path):
                self.assertEqual(resolve(path).func, routeall)

    def test_password_pages_are_proxied_to_the_storefront(self):
        for path in ("/forgot-password", "/reset-password"):
            with self.subTest(path=path):
                self.assertEqual(resolve(path).func, routeall)

    def test_unknown_pages_are_proxied_to_next(self):
        # The catch-all lets Next.js render its own 404 (with site chrome)
        # instead of Django's bare or debug page.
        for path in ("/store/orders/2", "/some/unknown/page", "/products/x/y"):
            with self.subTest(path=path):
                self.assertEqual(resolve(path).func, routeall)

    def test_api_paths_are_not_proxied(self):
        self.assertIsNot(resolve("/graphql/").func, routeall)
