# SellHustle backoffice

Merchant admin, served under `/store/*` on each store's hostname. It manages
products, collections, orders, customers, shipping, payments and store
settings.

## Authentication handoff

The backoffice does not own login. A merchant authenticates in
[`apps/auth`](../auth), which redirects to:

```text
<store-host>/store/auth#<single-use-code>
```

The code is a 60-second, single-use exchange code. `/store/auth` reads it from
the URL fragment, exchanges it for a JWT access/refresh pair, and removes the
fragment from the address bar. The code never reaches nginx/proxy access logs.

## Development

```bash
cp .env.example .env.local
pnpm install
pnpm dev:backoffice       # http://localhost:3003
```

All GraphQL calls use the relative `/graphql/` path on the store's own host, so
`django-tenants` selects the store schema and the HttpOnly auth cookies stay on
that host. Account tables are shared in the public schema, which is on the
tenant search path, so no absolute API URL is needed. The app is normally
reached through the API at `<store>.localhost:8000/store/...`.

## Environment

| Variable | Purpose |
|---|---|---|
| `NEXT_PUBLIC_AUTH_URL` | Onboarding app, used for login/refresh redirects |
| `NEXT_PUBLIC_GOOGLE_PLACES_API` | Browser key for address autocomplete; restrict it by referrer |
| `SCHEMA_PATH` | Schema source for `pnpm codegen` only |

## Build

```bash
docker build -f apps/backoffice/Dockerfile -t sh-backoffice .
```

## Known constraints

- Google Places autocomplete is optional locally; set the key to exercise it.
- Authentication cookies are scoped to the store host; the onboarding app hands
  off a single-use auth code instead of sharing tokens across subdomains.
