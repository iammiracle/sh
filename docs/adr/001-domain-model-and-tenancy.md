# ADR 001: Domain Model, Naming, and Multi-Tenant Identity

- **Status:** Implemented (Phase 2A, 2B, and 2C complete)
- **Context:** SellHustle Multi-Tenant E-Commerce Platform (`apps/api`)

---

## 1. Context & Problem Statement

SellHustle was originally built in 2022 as a multi-tenant Shopify-like platform using Django and `django-tenants` (PostgreSQL schema-per-tenant). When reviving the codebase into a monorepo, several domain and architectural flaws surfaced:

1. **Infrastructure terms leaked into the domain model:**
   - The codebase has *both* a `Tenant` model (`TenantMixin`) and a separate `Store` model in `apps/api/tenant/models.py`, even though 1 store = 1 PostgreSQL schema.
   - Fields are redundantly or awkwardly named (e.g., `Store.business_name` instead of `Store.name`; `UserType.CLIENT` to mean "merchant").
2. **Cross-schema `User` duplication:**
   - `account` is listed in **both** `SHARED_APPS` and `TENANT_APPS`.
   - Every time a new store is created, `tenant/signals.py` serializes and copies the superuser and merchant `User` rows from `public` into the new tenant schema.
   - On every login or token refresh, `shbackend/schema.py` (`update_last_jwt_iat` and `sync_refresh_tokens`) loops across `public` and *every* tenant schema the merchant owns to synchronize `last_jwt_iat` and `RefreshToken` rows.
3. **Rigid user roles (`CLIENT` vs. `CUSTOMER`):**
   - A `User` is assigned a single `user_type`. In reality, a **merchant** (someone who owns a store) can also shop as a **customer** on another merchant's store, and a customer can later decide to open their own store.
   - Shoppers currently must create separate accounts per store instead of having a unified login that still preserves per-store customer isolation.

---

## 2. Decision: Ubiquitous Language & Tenancy Boundary

Following **Domain-Driven Design (DDD)**, we align model names with the e-commerce domain rather than the tenancy library, and separate **global identity** from **store-scoped customer data**.

### 2.1 Ubiquitous Language

| Domain Concept | Model | Schema | Responsibility |
|---|---|---|---|
| **Person / Login** | `User` | `public` only | Single global identity (email, password, phone verification, JWT auth). Not locked to a single role. |
| **Shop / Tenant** | `Store` *(inherits `TenantMixin`)* | `public` only | The tenant itself: PostgreSQL schema, subdomain (`Domain`), `name`, currency, branding, legal/tax metadata. Replaces the `Tenant` + `Store` split. |
| **Merchant / Staff** | `StoreMembership` | `public` only | Links a `User` to a `Store` with a role (`OWNER`, `ADMIN`, `STAFF`). A "Merchant" is any `User` with a store membership. |
| **Shopper** | `Customer` | Each `Store`'s schema | Store-isolated customer profile (orders, addresses, merchant notes, marketing consent). Optionally references `public.User` (`user_id` / `user_uuid`), or `None` for guest checkout. |

### 2.2 Naming Improvements

- **`Tenant` + `Store` → `Store(TenantMixin)`:** Set `TENANT_MODEL = "store.Store"` (or `"tenant.Store"`). `django-tenants` does not require the model to be named `Tenant`.
- **`Store.business_name` → `Store.name`:** Inside a `Store` model, `business_name` is redundant (`store.name` is concise and idiomatic). If a legal entity name is needed for payouts/tax, keep it distinct (e.g., `legal_name`).
- **`UserType.CLIENT` → `StoreMembership.Role`:** Eliminate the ambiguous term `client`. Access to a store's backoffice is authorized by checking `StoreMembership(user=request.user, store=request.tenant)`.
- **`Store.linkedIn_url` → `Store.linkedin_url`:** Standardize snake_case field naming.

### 2.3 Why Centralized Auth + Per-Store `Customer`?

```text
public schema (shared)
├── User (global identity & JWT auth)
├── Store (TenantMixin — 1 schema per store)
├── Domain (<store>.sellhustle.com)
└── StoreMembership (User <-> Store, role: OWNER | STAFF)

tenant schema: store_acme (isolated per store)
├── Customer (user_uuid -> public.User [nullable for guests], notes, addresses)
├── Product / Variant / Collection
├── Order / OrderLine
├── Payment / Payout
└── Shipping / Marketing
```

- **Frictionless buyer experience (like Shop / Shopify SSO):** A shopper signs in once with their global `User` account and can buy from any store without creating a new password. A merchant can also buy from another store using the same account.
- **Strict merchant data isolation:** Each store still owns its own `Customer` rows, order history, addresses, and notes inside its own PostgreSQL schema. Store A can never query Store B's customers.
- **Eliminates cross-schema sync bugs:** Removing `account` and `graphql_jwt.refresh_token` from `TENANT_APPS` deletes `tenant/signals.py` user-copying and `shbackend/schema.py` multi-schema token-sync loops entirely.

### 2.4 Platform Analytics Without Cross-Schema Queries or Customer PII

A common question with schema-per-tenant SaaS is: *"If every store's customers and orders live in separate schemas, how does SellHustle (the platform) run company-wide analytics?"*

- **Why `Customer` still stores `email`/`first_name`/`last_name` per store:** Most e-commerce checkouts are **guest checkouts** (`user=None`), so each store needs local contact fields for fulfillment and receipts. Linking `Customer.user` with `on_delete=SET_NULL` keeps a store's order history intact even if a global `User` deletes their account.
- **How SellHustle runs platform-wide analytics (OLTP vs. OLAP):** Never run live `UNION ALL` queries across thousands of tenant schemas in the operational PostgreSQL database. Instead, emit domain events (`order.placed`, `payment.succeeded`, `store.created`) asynchronously via Celery / an outbox table carrying **non-PII metrics** (`store_id`, `amount`, `currency`, `status`, `timestamp`) into a dedicated analytics store (or `public` roll-up table / ClickHouse / BigQuery). That gives SellHustle real-time GMV, active store counts, and payout volume without touching customer PII or slowing down store checkouts.

---

## 3. Implementation Progress

- [x] **Phase 2A (Completed):** Merged `Tenant` + `Store` into `Store(TenantMixin)` (`TENANT_MODEL = "tenant.Store"`), renamed `business_name` → `name` and `linkedIn_url` → `linkedin_url`, added `StoreMembership` (`OWNER` / `ADMIN` / `STAFF`), added `myStores` query, regenerated clean `tenant/migrations/0001_initial.py`, and verified Django system checks + GraphQL schema (`172` types).
- [x] **Phase 2B (Completed):** Extracted `Customer` and `Address` into a dedicated `customer` tenant app (`TENANT_APPS`), moved `account` (`User`), `django.contrib.auth`, and `graphql_jwt.refresh_token` to `SHARED_APPS` only, deleted cross-schema user/token/password syncing (`tenant/signals.py`, `set_new_password_in_all_tenants`, `sync_refresh_tokens`), updated `merchant_required` decorator to check `StoreMembership`, and regenerated clean `0001_initial.py` migrations across all apps.
- [x] **Phase 2C (Completed):** Tightened all remaining `user_type == UserType.CLIENT` checks to store-scoped `is_store_merchant` / `merchant_required` (preventing cross-tenant privilege escalation), exposed `User.stores` on GraphQL `UserType`, and synced GraphQL queries/mutations and generated schemas in `apps/auth`, `apps/backoffice`, and `apps/storefront` to consume `Store.name`, `Store.domains`, `Store.linkedinUrl`, and `User.stores`.
