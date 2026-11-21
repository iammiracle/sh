# SellHustle storefront

Customer-facing store rendered on each store's own hostname
(`<store>.DOMAIN`). It is a Next.js server because pages are rendered per
request: the Django API selects the tenant from the host and the storefront
must not share one store's data with another.

The UI is an original clean-room implementation, not the purchased Evara
template that this app used before the public-release cleanup. It has no
bundled stock photos, icon fonts or third-party design assets: product images,
logos and banners come from the store's own image host, and the only external
script is Flutterwave's checkout.

## What it does

- Storefront home with store branding, categories and featured products
- Product catalog with search, category filter and sort
- Product detail with image gallery, stock state and quantity
- Cart persisted in local storage; draft order and order lines on the API
- Guest or signed-in checkout with delivery options and Flutterwave payment
- Customer sign-in/registration, order history and saved addresses
- Guest order confirmation kept in browser storage (the order UUID is a
  capability, so it never goes in a URL)
- Original About, Contact, Privacy and Terms pages using the store's details

## Development

```bash
cp .env.example .env.local
pnpm install
pnpm dev:storefront        # http://localhost:3002
```

In development, open a store through the API host (`http://<store>.localhost:8000`)
rather than `localhost:3002`, so the browser and the Next.js server resolve the
same tenant. The storefront calls the API server-to-server with
`API_INTERNAL_URL` and forwards the store host as `X-Forwarded-Host`.

## Environment

| Variable | Purpose |
|---|---|
| `API_INTERNAL_URL` | Server-side GraphQL endpoint, e.g. `http://api:8000/graphql/` in Compose |
| `BACKOFFICE_URL` | Build-time target for the `/store/*` rewrite |
| `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` | Flutterwave public key (test key locally) |
| `NEXT_PUBLIC_MARKETING_URL` | Footer link back to the marketing site |
| `SCHEMA_PATH` | Schema source for `pnpm codegen` only |

Customer sessions are host-only HttpOnly cookies set by the API on the store's
own hostname; no token is stored in JavaScript.

## Build

Built from the repo root because the pnpm lockfile is shared:

```bash
docker build -f apps/storefront/Dockerfile -t sh-storefront .
```

## Known constraints

- Flutterwave verification is server-side. Local checkout can open the payment
  modal only with a real test public key, and `/verify-payment` calls the API,
  which verifies the transaction with Flutterwave using the secret key.
- A guest order is addressed by its unguessable UUID plus the customer email
  saved at checkout. The confirmation page reads both from local storage
  instead of putting them in the URL.
- Catalog pages load the tenant's product list in one query. Add server-side
  pagination or search before using this with a large catalog.
- The storefront server is reached through the API in Compose and should not be
  published directly in production.
