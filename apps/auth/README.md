# SellHustle onboarding (web)

This app is the **merchant onboarding frontend**: sign-up, login, phone
verification and first-store creation. It is a static Next.js export served by
nginx. It is a client of the Django GraphQL API, not a separate authentication
backend.

Identity is owned by [`apps/api`](../api) (`account` app, shared `public`
schema): users, JWTs, refresh tokens, password reset and phone/email
verification all live there. This app never issues, validates or stores a token;
the API sets host-only HttpOnly access/refresh cookies.

## Flow

```
marketing → /register → /phone-verification → /business
          → short-lived auth code → <store>.DOMAIN/store/auth#<code>
          → backoffice exchanges the code for host-only HttpOnly cookies
```

The exchange code is single-use, expires after 60 seconds, and is carried in the
URL **fragment** so it is not sent to nginx or reverse-proxy access logs.

Password reset and email verification follow the same rule: they are static
pages that read `uid` and `token` from the fragment (`/reset-password#...`,
`/verify-email#...`). The API builds those links, so the token never appears in
a server log.

## Development

Use the root pnpm workspace; do not run `npm install` or `yarn` inside this app.

```bash
cp .env.example .env.local
pnpm install
pnpm dev:auth        # http://localhost:3001
```

The public GraphQL endpoint is `NEXT_PUBLIC_API_URL` (default
`http://localhost:8000/graphql/`). `NEXT_PUBLIC_*` values are baked into the
browser bundle at build time, so they are build arguments in the Dockerfile.

## Build

Static export, then nginx:

```bash
pnpm build
docker build -f apps/auth/Dockerfile -t sh-auth .
```

## Boundaries

- **Do not** add server-side secrets or privileged API calls here; the output is
  public JavaScript.
- **Do not** turn this into a separate auth microservice. If the identity
  boundary ever needs to be extracted, use an OIDC provider rather than
  hand-rolling one.
- The backoffice and storefront have their own login surfaces because they run
  on tenant subdomains; they use the same global identity in the API.

See [ADR 003](../../docs/adr/003-auth-boundary.md) for the decision record.
