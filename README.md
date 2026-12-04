# SellHustle

**A multi-tenant e-commerce platform for African merchants, like Shopify for Africa.**

SellHustle let a merchant sign up, create a store on their own subdomain, list products, take orders and get paid through local payment rails (Flutterwave card, mobile money and USSD, with Naira as the default currency). The startup did not succeed. This repository brings the code back as an open learning project for DevOps, Kubernetes and, later, microservices, with every change documented in the [changelog](CHANGELOG.md).

> **Status:** being revived. Every app runs from its own Docker image with Docker Compose (release `2026.11.07`), and GitHub Actions lints the Next.js apps and builds every image on push (release `2026.11.10`). It is not production-ready yet.

---

## History

| Period | What happened |
|---|---|
| Early | First version built on **Odoo**. That code is not part of this repo. |
| Jun – Dec 2022 | Rebuilt from scratch as a **Django + Next.js** platform by a team of about 11 contributors, in five separate Bitbucket repositories. |
| Dec 2022 | Development stopped. |
| Nov 2026 | Imported into this monorepo without the old git history, then cleaned up and restructured. Each folder's source commit is recorded in the first commit. |

---

## Architecture

```
                 ┌────────────────┐     ┌────────────────┐     ┌────────────────┐
  merchants ───▶ │   apps/auth    │ ──▶ │apps/backoffice │     │ apps/marketing │ ◀── visitors
                 │ sign-up/login  │     │ merchant admin │     │  public site   │
                 └───────┬────────┘     └───────┬────────┘     └────────────────┘
                         │       GraphQL        │
                         ▼                      ▼
                 ┌──────────────────────────────────────┐     ┌─────────────────┐
  shoppers ───▶  │               apps/api               │ ◀── │ apps/storefront │ ◀── shoppers
                 │   Django · GraphQL · multi-tenant    │     │  customer shop  │
                 └───┬──────────┬──────────┬────────────┘     └─────────────────┘
                     ▼          ▼          ▼
                 PostgreSQL   Redis +    External: Flutterwave, Twilio,
                 (schema per  Celery     ImageKit, SMTP
                  tenant)     workers
```

| App | What it does | Stack |
|---|---|---|
| [`apps/api`](apps/api) | Core GraphQL API. Each merchant (tenant) gets its own PostgreSQL schema. Handles products, variants, collections, orders, payments, payouts, shipping and accounts. | Django, django-tenants, Graphene, Celery |
| [`apps/backoffice`](apps/backoffice) | Merchant admin (the back office of each store): manage products, orders, customers and store settings | Next.js, Apollo, Redux, antd |
| [`apps/storefront`](apps/storefront) | Customer shop: browse, cart, checkout and pay | Next.js, Apollo, original CSS |
| [`apps/auth`](apps/auth) | Merchant onboarding UI: sign-up, login, phone verification and store creation. Static client; identity lives in `apps/api`. | Next.js, Apollo, antd |
| [`apps/marketing`](apps/marketing) | Public marketing website | Next.js, Tailwind |

---

## Repository layout

```
.
├── apps/               # everything that gets deployed, one folder per service
├── docs/               # architecture notes and Architecture Decision Records (ADRs)
├── scripts/            # backup and restore helpers
├── docker-compose.yml  # the whole stack: every app, plus PostgreSQL and Redis
├── CHANGELOG.md        # dated releases (CalVer, Keep a Changelog)
└── README.md
```

Architecture docs:
- [ADR 001: Domain Model, Naming, and Multi-Tenant Identity](docs/adr/001-domain-model-and-tenancy.md)
- [ADR 002: GraphQL Schema Exposure, Authorization, and Payment Integrity](docs/adr/002-graphql-security-and-payment-integrity.md)
- [ADR 003: Authentication Is a Module, Not a Separate Service](docs/adr/003-auth-boundary.md)
- [Storefront asset licence audit](docs/licensing.md)
- [API Hardening & Production Readiness (Phase 1)](docs/architecture/api-hardening-phase-1.md)

Coming as the DevOps work progresses: `infra/` (Kubernetes, Terraform).

---

## Roadmap

The revival follows the [Twelve-Factor App](https://12factor.net) methodology. Each step lists the factors it addresses.

- [x] **Version control.** Monorepo, clean import, role-based app names *(I. Codebase)*
- [x] **Upgrade runtimes.** Python 3.15, Django 6.1, Next.js 16, React 19, uv, pnpm workspace *(II. Dependencies)*
- [x] **Containerise.** One image per app, plus Docker Compose with Postgres and Redis *(II, VII, X)*
- [x] **CI.** Build, lint and test each app on change; versioned images *(V. Build, release, run · XI. Logs)*. GitHub Actions lints and type-checks the Next.js apps, runs Ruff + Django checks + migration drift + tenant-schema tests against PostgreSQL 18, validates every frontend `.gql` document against the API schema, and builds multi-arch images on `main`.
- [ ] **Stateless services.** Media uploads moved to object storage; runtime config for the frontends *(III, IV, VI)*
- [ ] **Kubernetes.** Deployments for the web and worker processes, a migrations Job, wildcard ingress for tenant subdomains *(VI, VIII, IX, XII)*
- [ ] **Observability.** Structured logs, metrics, tracing
- [ ] **Microservices.** Extract bounded contexts such as payments and notifications

---

## Running locally

There are two ways to run SellHustle:

- **With Docker:** every app runs from its image in the registry. Nothing to install except Docker.
- **On your machine:** only PostgreSQL and Redis run in Docker, and the apps run with `uv` and `pnpm`. Use this when you are changing code.

### With Docker

```bash
cp .env.example .env                  # Postgres credentials and image tags
cp apps/api/.env.example apps/api/.env   # then fill in
docker compose up -d
docker compose ps                     # migrate shows "Exited (0)"; the others are running
```

ImageKit is optional: leave `IMAGEKIT_PRIVATE_KEY` empty and uploads are
written to the `sh-media-data` volume (`/app/media`) and served from `/media/`.
Set the key to put uploads on the ImageKit CDN instead.

`docker compose up` starts these services:

| Service | What it does |
|---|---|
| `db` | PostgreSQL 18; data kept in the `sh-pg-data` volume |
| `redis` | Redis 8, the Celery broker |
| `migrate` | Runs once, then exits: `migrate_schemas`, then `setup` (public tenant + first superuser). Both are safe to run again. |
| `api` | Django on Daphne, port 8000. Starts after `migrate` has succeeded. |
| `worker` | Celery worker: emails and image uploads. |
| `marketing` | Public website, port 3000: where a merchant starts. Its buttons link to auth. Static export on nginx. |
| `auth` | Merchant onboarding (sign-up, login, phone verification, store creation), port 3001. Static export on nginx; it is a client, not the identity backend. |
| `storefront` | Each store's shop. Node server (pages rendered per request). No published port: the API forwards page requests to it. |
| `backoffice` | Merchant admin at `/store/...`. Node server, reached through the API and the storefront. |

A store page travels: browser → `api` (Django picks the store from the hostname) → `storefront` (renders it, calling `api` server to server) → for `/store/*`, `backoffice`.

Images are built and pushed by GitHub Actions on every push to `main` (`.github/workflows/`); the commands below do the same by hand. Compose pulls `API_IMAGE:API_TAG` from the root `.env`, so to deploy a new version or roll back, you change `API_TAG`. Tags are `<commit date YYYYMMDD>-<short hash>`. Images live in GitHub Container Registry (`ghcr.io`); log in once with a token that has `write:packages` before pushing by hand:

```bash
echo "$GITHUB_TOKEN" | docker login ghcr.io -u iammiracle --password-stdin
```

To build and push one (amd64 + arm64, e.g. a VPS and a Raspberry Pi):

```bash
TAG=$(git log -1 --format=%cd --date=format:%Y%m%d)-$(git rev-parse --short HEAD)
docker buildx build --builder buildx-multi-arch \
  --platform linux/amd64,linux/arm64 \
  -t ghcr.io/iammiracle/sh-api:$TAG --push apps/api
```

The Next.js images are built from the repo root, because the pnpm lockfile is shared by all Next.js apps. `NEXT_PUBLIC_*` values are written into the JavaScript at build time, so they are build arguments. They are addresses the browser uses, so `localhost` or a relative path, not service names. The storefront's `BACKOFFICE_URL` is the exception: the storefront server itself calls it, so it uses the service name, and Next.js fixes rewrites at build time, so it is a build argument too:

```bash
docker buildx build --builder buildx-multi-arch \
  --platform linux/amd64,linux/arm64 \
  -f apps/auth/Dockerfile \
  --build-arg NEXT_PUBLIC_API_URL=http://localhost:8000/graphql/ \
  --build-arg NEXT_PUBLIC_AUTH_URL=http://localhost:3001 \
  --build-arg NEXT_PUBLIC_MARKETING_URL=http://localhost:3000 \
  -t ghcr.io/iammiracle/sh-auth:$TAG --push .

docker buildx build --builder buildx-multi-arch \
  --platform linux/amd64,linux/arm64 \
  -f apps/marketing/Dockerfile \
  --build-arg NEXT_PUBLIC_ASSETS_URL=https://ik.imagekit.io/w4xhcik3s/sh \
  --build-arg NEXT_PUBLIC_AUTH_URL=http://localhost:3001 \
  -t ghcr.io/iammiracle/sh-marketing:$TAG --push .

docker buildx build --builder buildx-multi-arch \
  --platform linux/amd64,linux/arm64 \
  -f apps/storefront/Dockerfile \
  --build-arg NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxxxxx \
  --build-arg NEXT_PUBLIC_MARKETING_URL=http://localhost:3000 \
  --build-arg BACKOFFICE_URL=http://backoffice:3000 \
  -t ghcr.io/iammiracle/sh-storefront:$TAG --push .

docker buildx build --builder buildx-multi-arch \
  --platform linux/amd64,linux/arm64 \
  -f apps/backoffice/Dockerfile \
  --build-arg NEXT_PUBLIC_AUTH_URL=http://localhost:3001 \
  -t ghcr.io/iammiracle/sh-backoffice:$TAG --push .
```

Useful commands:

```bash
docker compose logs -f api worker     # follow the logs
docker compose logs migrate           # what the last migration run did
docker compose down                   # stop; data is kept
docker compose down -v                # stop and delete the database (fresh start)
pnpm backup                           # dump every schema to backups/
```

Each container rotates its logs (10 MB per file, 3 files). App containers run
with `no-new-privileges`; `api` and `worker` use `init` to reap child processes,
and the worker gets 30 seconds to finish in-flight tasks on shutdown.

### Backups

`scripts/backup.sh` runs `pg_dump` inside the `db` container, so the host needs
no PostgreSQL client. Every tenant schema goes into one custom-format dump:

```bash
pnpm backup                                              # backups/sellhustle-<timestamp>.dump
bash scripts/restore.sh backups/sellhustle-<timestamp>.dump --yes
```

Restore stops `api` and `worker`, drops and recreates the database, restores the
dump, then starts them again. It destroys current data and requires `--yes`.

If you already have a `sh-pg-data` volume from before the migration squash,
`migrate` can fail with `InconsistentMigrationHistory`. Use a fresh volume
(`docker compose down -v`) for local development, or restore the database into
a new volume. This destroys local data; do not run it against a real deployment.

Migrations are append-only. Editing a file that has already been applied
desynchronises `django_migrations` from the code, and the next deployment fails
with the same `InconsistentMigrationHistory` error; add a new migration instead.

Inside a container, `localhost` is the container itself, so containers reach each other by service name (`http://storefront:3000`). Stop `pnpm dev:marketing` and `pnpm dev:auth` first, or they compete for ports 3000 and 3001.

### System dependencies

Some dependencies are OS libraries that `uv`/`npm` cannot install. Install them with your system package manager:

| Library | Needed by | macOS | Debian / Ubuntu | Alpine |
|---|---|---|---|---|
| `libmagic` | `apps/api` (python-magic, through django-versatileimagefield) | `brew install libmagic` | `apt-get install libmagic1` | `apk add libmagic` |

On macOS, `brew bundle --file=apps/api/Brewfile` installs these in one step.

### API on your machine

PostgreSQL 18 and Redis 8 still run in Docker, so everyone gets the same versions. Django 6.1 needs PostgreSQL 15 or later, and django-tenants needs PostgreSQL, so SQLite will not work. Start only those two services: the `api` container would take port 8000.

```bash
cp .env.example .env        # Postgres credentials, read by docker compose
docker compose up -d db redis
docker compose ps           # wait until both show "healthy"
```

If Homebrew's Postgres or Redis is running, stop it first so ports 5432 and 6379 are free: `brew services stop postgresql@14 redis`.

```bash
cd apps/api
cp .env.example .env   # then fill in; DATABASE_URL must match the root .env credentials
uv sync
make migrate           # migrate_schemas: the public schema and every store's schema
make setup             # public tenant + first superuser (safe to run again)
make run               # Daphne via runserver on :8000
make worker            # in another terminal: Celery worker
```

See [`apps/api/README.md`](apps/api/README.md) for the other commands.

### Frontends (pnpm workspace)

All Next.js apps share one [pnpm](https://pnpm.io) workspace and a single `pnpm-lock.yaml` at the repo root. Use pnpm only: `npm install` or `yarn` inside an app creates a conflicting lockfile.

```bash
brew install pnpm                 # or: npm install -g pnpm
pnpm install                      # once, from the repo root: installs every app

cp apps/backoffice/.env.example apps/backoffice/.env.local   # per app, then fill in
pnpm dev:backoffice               # also: dev:auth, dev:storefront, dev:marketing
pnpm build                        # build every app
pnpm --filter @sh/backoffice add <package>         # add a dependency to one app
```

| App | Package | Dev port |
|---|---|---|
| backoffice | `@sh/backoffice` | 3003 |
| auth | `@sh/auth` | 3001 |
| storefront | `@sh/storefront` | 3002 |
| marketing | `@sh/marketing` | 3000 |
| api (Django) | — | 8000 |

Port 5000 is avoided on purpose: on macOS 12+ it is taken by AirPlay Receiver.

---

## CI/CD configuration

Image builds read public frontend configuration from repository **variables**
(Settings → Secrets and variables → Actions → Variables), not secrets:

| Variable | Used by | Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | auth | `https://api.example.com/graphql/` |
| `NEXT_PUBLIC_AUTH_URL` | marketing, storefront, backoffice | `https://accounts.example.com` |
| `NEXT_PUBLIC_MARKETING_URL` | marketing, auth, storefront | `https://example.com` |
| `NEXT_PUBLIC_ASSETS_URL` | marketing | `https://ik.imagekit.io/<id>/sh` |
| `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` | storefront | `FLWPUBK_TEST-...` |
| `NEXT_PUBLIC_GOOGLE_PLACES_API` | backoffice | browser key restricted by referrer |
| `BACKOFFICE_URL` | storefront | `http://backoffice:3000` (service address, not public) |

Images are published to GitHub Container Registry (`ghcr.io/iammiracle/...`) with
the workflow's built-in `GITHUB_TOKEN` (`packages: write`), so there is no registry
secret to create or rotate. New packages are private by default: set each one to
**Public** under the repository's **Packages** tab if a server should pull it
without running `docker login ghcr.io`. `NEXT_PUBLIC_*` values are compiled into
the browser bundle; never put a private key there.

## Known issues

- The storefront UI is an original clean-room implementation after removing the purchased Evara theme; see [docs/licensing.md](docs/licensing.md). No template assets or icon fonts are shipped.
- Checkout has been exercised end to end against a local order and a Flutterwave test modal, but not against live Flutterwave keys in CI.
- Guest checkout uses the draft order's unguessable UUID as a bearer capability in the storefront's browser storage. New guest orders also require the customer email, but a server-issued, scoped guest token would be stronger.
- The API rate-limits and bounds GraphQL queries, but a public deployment should still put a WAF or ingress-level limit in front of it. The catalog query loads all of a tenant's products until server-side pagination is added.
- Nested catalog resolvers (`collectionproduct`, `ratings`, `qty_on_hand`) issue one query per row, and the code does not use `prefetch_related` yet, so catalog pages slow down as a store grows.
- `Order.status` has no database index, so filtering a large orders list degrades over time.
- The onboarding app is a static export, so password reset and email verification carry their token in the URL fragment (`/reset-password#...`, `/verify-email#...`) and render on a static page. The token never reaches a server log.
- A merchant who owns more than one store is signed in to the first store; there is no store picker.
- The backoffice and marketing apps still load Google Fonts (the backoffice also Font Awesome) from public CDNs, and the backoffice keeps the 2022 admin template's static assets. Their licences have not been audited; see [docs/licensing.md](docs/licensing.md).
- Refresh tokens rotate on use. All three frontends share one in-flight refresh now, but a failed refresh still signs the user out.
- Automated tests cover the health checks, auth middleware, payment verification, schema contract and server-owned order pricing. Coverage of the remaining GraphQL mutations is still being expanded.

---

## Credits

Originally built in 2022 by the SellHustle team. Revived and maintained by **Miracle Ayodele**.
