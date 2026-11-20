# ADR 002: GraphQL Schema Exposure, Authorization, and Payment Integrity

- **Status:** Implemented
- **Context:** SellHustle Multi-Tenant E-Commerce API (`apps/api`)

---

## 1. Context & Problem Statement

A security audit of the revived 2022 Django + Graphene codebase uncovered five **P0** vulnerabilities typical of ORM-backed GraphQL APIs and early-stage e-commerce prototypes:

1. **GraphQL ORM traversal & PII exposure:** `DjangoObjectType` subclasses omitted explicit `fields` allowlists, allowing unauthenticated storefront queries (`getStoreInfo`, `allProducts`) to traverse into `Store.owner`, `Store.memberships`, `Product.private_metadata`, `Product.order_lines → Order → Customer → Payment`, and `User.nin` / `User.notes`. Several administrative queries (`getUsers`, `getPayouts`, `getEmailSubscribers`, `dashboardReport`, `searchOrder`, `getCustomerByEmail`) were publicly readable.
2. **Client-forged payments:** `PaymentSerializer` allowed clients to write `status="success"` and arbitrary amounts directly, and `Payment.save()` marked the order `CONFIRMED` without server-side verification against Flutterwave or idempotency constraints on `tx_ref`.
3. **Client-controlled order pricing & status:** `OrderSerializer` and `OrderLineSerializer` accepted client-supplied `unit_price`, `discount`, `total_price`, and `status`, allowing a shopper to buy any product for ₦1 or create a `CONFIRMED` order without paying.
4. **Missing authorization (default-allow):** Mutations such as `updateOrder`, `updateOrderLine`, `deleteOrderLine`, `createPriceList`, `createProductMedia`, `ListCreateCollectionProductMutation`, `deleteEmailSubscriber`, and `deleteStockNotification` lacked merchant or object-ownership checks.
5. **Destructive account-deletion cascade:** `Store.owner` used `on_delete=CASCADE` with `Store.auto_drop_schema = True`, meaning deleting a user could drop an entire store's PostgreSQL schema.

---

## 2. Decisions & Implemented Controls

### 2.1 Explicit GraphQL Field Allowlists (OWASP API3)
- Every public-reachable `DjangoObjectType` (`StoreType`, `ProductGraphqlType`, `ProductRateType`, `CategoryType`, `CollectionType`, `UserType`, `AddressType`, `CustomerType`) now declares an explicit `fields = (...)` allowlist.
- `StoreType` excludes `owner`, `memberships`, `schema_name`, and `is_active`; sensitive tax identifiers (`tin_vat`, `cac_number`) return `None` unless `is_store_merchant(info.context.user, self)` is true.
- `ProductGraphqlType` excludes `private_metadata`, `order_lines`, `stocknotification_set`, `productrate_set`, and `search_vector`.
- `UserType` excludes `password`, `nin`, `notes`, `last_jwt_iat`, `refresh_tokens`, and cross-tenant reverse relations.

### 2.2 Default-Deny Authorization
- `is_store_merchant(user, store)` / `@merchant_required` checks `StoreMembership` on the **active** store so a merchant on Store A cannot act on Store B.
- Locked down `getUsers`, `getCustomersAccounts`, `getCustomerByEmail`, `getPayouts`, `allPayments`, `getEmailSubscribers`, `dashboardReport`, `searchOrder`, `deleteEmailSubscriber`, `deleteStockNotification`, `priceList`, `productMedia`, `collectionProduct`, and `ListCreateCollectionProductMutation` to `@merchant_required`.
- Enforced object-level ownership checks on `getAddress`, `getPayment`, `getOrder`, `getOrderLine`, `updateOrder`, `deleteOrder`, `updateOrderLine`, and `deleteOrderLine`.
- Guest checkout is the deliberate exception: a draft order with `user=None` is addressed by its unguessable UUID, which acts as the guest session capability for adding/updating lines. Authenticated orders are always owner-checked. A signed guest token would be stronger and is tracked as a follow-up.
- Restricted global `User` admin mutations (`UpdateCustomerAccount`, `DeleteCustomerAccount`) to `is_superuser`.

### 2.3 Server-Owned Order Pricing & State Machine
- `OrderSerializer` and `OrderLineSerializer` mark `total_price`, `unit_price`, `price_subtotal`, `discount`, and `tax_rate` as server-owned (`read_only`).
- Order creation runs inside `transaction.atomic()`, locks products with `select_for_update()`, looks up prices directly from `Product.price` using `Decimal`, forces initial status to `OrderStatus.DRAFT`, and recalculates `Order.total_price`.
- Status transitions on `OrderSerializer.update()` are merchant-only and validated against `ALLOWED_MERCHANT_STATUS_TRANSITIONS`.

### 2.4 Server-Side Flutterwave Verification & Signed Webhooks
- Removed `status`, `total`, `captured_amount`, `charged_amount`, `app_fee`, and `merchant_fee` from `PaymentInput` and marked them `read_only` on `PaymentSerializer`.
- Added `payment/flutterwave.py` calling Flutterwave's `/transactions/{id}/verify` endpoint and asserting `status == "successful"`, exact `tx_ref`, matching `currency`, and `amount >= order.total_price`.
- Added `unique=True` on `Payment.tx_ref` and `Payment.provider_transaction_id` for idempotency.
- Added `POST /webhooks/flutterwave/` verifying `verif-hash` via `hmac.compare_digest` and re-verifying against Flutterwave's API. Because the callback is account-wide, the store is resolved from `meta.store_uuid` (or the request host), and the handler switches into that tenant schema before touching `Order`/`Payment`.

### 2.5 Tenant Safety & Container-Safe Media Uploads
- Changed `Store.owner` to `on_delete=models.PROTECT` and `Store.auto_drop_schema = False` so deleting a user can never drop a tenant schema.
- Updated `product/signals.py` to upload `ProductMedia` directly to ImageKit during the request lifecycle (removing the broken cross-container local-disk Celery task and `time.sleep(1)`) and enqueue CDN deletions via `transaction.on_commit`.

---

## 3. Verification
Automated regression coverage:
- `apps/api/shbackend/tests.py`: schema allowlist assertions, Flutterwave underpayment/`tx_ref` rejection, webhook signature enforcement, `Store.owner` `PROTECT`/`auto_drop_schema=False`, and a contract test that validates every frontend `.gql` document against the live GraphQL schema.
- `apps/api/order/tests.py`: tenant-schema tests proving that server pricing wins over a forged client `unit_price`, the store currency wins over a client `currency`, shipping is included in the total, and products without a price or with a mismatched currency are rejected.
