# SellHustle marketing

Public marketing site and the top of the merchant funnel. Static export served
by nginx; no Node runtime.

## Development

```bash
cp .env.example .env.local
pnpm install
pnpm dev:marketing        # http://localhost:3000
```

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_ASSETS_URL` | ImageKit base URL for hero/logo assets |
| `NEXT_PUBLIC_AUTH_URL` | Onboarding app; all “Get started”/login links point here |
| `NEXT_PUBLIC_MARKETING_URL` | Canonical site URL used for `og:url`, Twitter tags and `canonical` |

`NEXT_PUBLIC_*` values are baked into the static export at build time.

## Build

```bash
docker build -f apps/marketing/Dockerfile -t sh-marketing .
```

The nginx image serves `/healthz`, sets security headers and caches the
fingerprinted `/_next/static/` bundles immutably.
