# ADR 003: Authentication Is a Module, Not a Separate Service

- **Status:** Accepted
- **Context:** SellHustle monorepo (`apps/auth`, `apps/api`)

---

## 1. Context

The repository has an app called `apps/auth`. The name suggests a separate
authentication service, but the app is a static Next.js export: it contains
sign-up/login/onboarding screens and calls the Django GraphQL API. It has no
server-side auth code and cannot issue tokens.

The actual identity boundary is already in `apps/api`:

- `account.User` (global, `public` schema)
- `graphql_jwt` access/refresh tokens
- password reset, email confirmation and phone verification
- `tenant.StoreMembership` for merchant roles

The frontend uses a short-lived, single-use exchange code to hand the merchant
from the onboarding origin to a store subdomain, avoiding long-lived refresh
tokens in URLs.

## 2. Decision

1. **Keep identity in the Django modular monolith.** Do not extract `account`
   into a separate auth microservice. It is a shared kernel used by every
   request, every tenant and the storefront. Splitting it would add distributed
   token validation, duplicated user data, cross-service schema migrations and
   network failure modes without a current scaling reason.
2. **Treat `apps/auth` as a frontend surface, not a service.** It remains a
   separate static deployable because merchant onboarding has its own security
   headers, release cadence and funnel. It is documented as "onboarding" and
   can be renamed to `apps/onboarding` later without changing the backend.
3. **Use the exchange-code SSO handoff.** `tokenAuth`/`createStore` issue a
   60-second, single-use code; the backoffice exchanges it for its own JWTs.
   The code travels in the URL fragment, never the path, so proxies and access
   logs do not receive it.
4. **Keep customer login on the storefront.** Shoppers authenticate on the
   store's own hostname because `django-tenants` selects the schema from the
   host. They use the same global `User`; only the UI surface differs.
5. **If auth is ever extracted, adopt OIDC.** Use a maintained identity
   provider (Keycloak, Zitadel, an OIDC SaaS) instead of writing another
   hand-rolled token service. Payments, notifications and analytics are better
   first candidates for service extraction.

## 3. Consequences

Positive:

- one source of truth for users, roles and tokens;
- no cross-service user joins or distributed sessions;
- the onboarding frontend stays small, static and edge-cacheable;
- a clear interview answer: identity is a module, onboarding is a UI.

Trade-offs:

- `apps/auth` is one more image, workflow and set of public URLs to configure;
- browser sessions use host-only HttpOnly cookies rather than tokens in
  JavaScript. Cookie-authenticated GraphQL mutations are checked against an
  allowlist of `Origin` values; any new frontend origin must be added there;
- the customer login UI in the storefront and the merchant login UI in the
  onboarding app are intentionally separate and should share design tokens,
  not session code.

## 4. What would change this decision

Revisit extraction if:

- identity must be shared with non-Django services at a scale that justifies
  an OIDC provider;
- compliance requires a dedicated identity boundary or independent audit
  domain;
- onboarding needs a separately owned team/release cadence that cannot be
  served by the monorepo.
