# SellHustle

**A multi-tenant e-commerce platform for African merchants, like Shopify for Africa.**

SellHustle let a merchant sign up, create a store on their own subdomain, list products, take orders and get paid through local payment rails (Flutterwave card, mobile money and USSD, with Naira as the default currency). The startup did not succeed. This repository brings the code back as an open learning project for DevOps, Kubernetes and, later, microservices, with every change documented in the [changelog](CHANGELOG.md).

> **Status:** being revived. All apps run end to end locally on current versions (release `2026.11.05.1`); containerisation is next. It is not production-ready yet.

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
                 ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
  merchants ───▶ │  apps/auth   │ ──▶ │ apps/dashboard│     │apps/marketing│ ◀── visitors
                 │ sign-up/login│     │ merchant admin│     │ public site  │
                 └──────┬───────┘     └──────┬───────┘     └──────────────┘
                        │      GraphQL       │
                        ▼                    ▼
                 ┌─────────────────────────────────┐       ┌──────────────┐
  shoppers ───▶  │            apps/api             │ ◀──── │apps/storefront│ ◀── shoppers
                 │ Django · GraphQL · multi-tenant │       │ customer shop │
                 └───┬──────────┬──────────┬───────┘       └──────────────┘
                     ▼          ▼          ▼
                 PostgreSQL   Redis +    External: Flutterwave, Twilio,
                 (schema per  Celery     ImageKit, SMTP
                  tenant)     workers
```

| App | What it does | Stack |
|---|---|---|
| [`apps/api`](apps/api) | Core GraphQL API. Each merchant (tenant) gets its own PostgreSQL schema. Handles products, variants, collections, orders, payments, payouts, shipping and accounts. | Django, django-tenants, Graphene, Celery |
| [`apps/dashboard`](apps/dashboard) | Merchant admin: manage products, orders, customers and store settings | Next.js, Apollo, Redux, antd |
| [`apps/storefront`](apps/storefront) | Customer shop: browse, cart, checkout and pay | Next.js, Apollo, Redux, Bootstrap |
| [`apps/auth`](apps/auth) | Merchant sign-up, login, phone verification and store onboarding | Next.js, Apollo, antd |
| [`apps/marketing`](apps/marketing) | Public marketing website | Next.js, Tailwind |

---

## Repository layout

```
.
├── apps/           # everything that gets deployed, one folder per service
├── CHANGELOG.md    # dated releases (CalVer, Keep a Changelog)
└── README.md
```

Coming as the DevOps work progresses: `infra/` (Kubernetes, Terraform), `docker-compose.yml`, `.github/workflows/` and `docs/`.

---

## Roadmap

The revival follows the [Twelve-Factor App](https://12factor.net) methodology. Each step lists the factors it addresses.

- [x] **Version control.** Monorepo, clean import, role-based app names *(I. Codebase)*
- [x] **Upgrade runtimes.** Python 3.15, Django 6.1, Next.js 16, React 19, uv, pnpm workspace *(II. Dependencies)*
- [ ] **Containerise.** One image per app, plus Docker Compose with Postgres and Redis *(II, VII, X)*
- [ ] **CI.** Build, lint and test each app on change; versioned images *(V. Build, release, run · XI. Logs)*
- [ ] **Stateless services.** Media uploads moved to object storage; runtime config for the frontends *(III, IV, VI)*
- [ ] **Kubernetes.** Deployments for the web and worker processes, a migrations Job, wildcard ingress for tenant subdomains *(VI, VIII, IX, XII)*
- [ ] **Observability.** Structured logs, metrics, tracing
- [ ] **Microservices.** Extract bounded contexts such as payments and notifications

---

## Running locally

> Work in progress. This section will be simplified once the apps are containerised.

### System dependencies

Some dependencies are OS libraries that `uv`/`npm` cannot install. Install them with your system package manager:

| Library | Needed by | macOS | Debian / Ubuntu | Alpine |
|---|---|---|---|---|
| `libmagic` | `apps/api` (python-magic, through django-versatileimagefield) | `brew install libmagic` | `apt-get install libmagic1` | `apk add libmagic` |

On macOS, `brew bundle --file=apps/api/Brewfile` installs these in one step.

### Backing services (PostgreSQL, Redis)

PostgreSQL 18 and Redis 8 run in Docker, so everyone gets the same versions. Django 6.1 needs PostgreSQL 15 or later, and django-tenants needs PostgreSQL, so SQLite will not work. The apps themselves still run on your machine.

```bash
cp .env.example .env        # Postgres credentials, read by docker compose
docker compose up -d        # start db + redis in the background
docker compose ps           # wait until both show "healthy"
```

`docker compose down` stops the services and keeps the data. `docker compose down -v` also deletes it, giving you a fresh database. If Homebrew's Postgres or Redis is running, stop it first so ports 5432 and 6379 are free: `brew services stop postgresql@14 redis`.

### API

```bash
cd apps/api
cp .env.example .env   # then fill in; DATABASE_URL must match the root .env credentials
uv sync
uv run python manage.py check
uv run python manage.py migrate_schemas --shared
```

### Frontends (pnpm workspace)

All Next.js apps share one [pnpm](https://pnpm.io) workspace and a single `pnpm-lock.yaml` at the repo root. Use pnpm only: `npm install` or `yarn` inside an app creates a conflicting lockfile.

```bash
brew install pnpm                 # or: npm install -g pnpm
pnpm install                      # once, from the repo root: installs every app

cp apps/dashboard/.env.example apps/dashboard/.env.local   # per app, then fill in
pnpm dev:dashboard                # also: dev:auth, dev:storefront, dev:marketing
pnpm build                        # build every app
pnpm --filter @sellhustle/dashboard add <package>          # add a dependency to one app
```

| App | Package | Dev port |
|---|---|---|
| dashboard | `@sellhustle/dashboard` | 3000 |
| auth | `@sellhustle/auth` | 3001 |
| storefront | `@sellhustle/storefront` | 3002 |
| marketing | `@sellhustle/marketing` | 3003 |
| api (Django) | — | 8000 |

Port 5000 is avoided on purpose: on macOS 12+ it is taken by AirPlay Receiver.

---

## Known issues

- The storefront is built on a purchased e-commerce template. Its assets must be replaced before the repository can be made public.
- The storefront signs JWTs in the browser with a public key (`apps/storefront/hooks/common/jwt.tsx`). This is to be replaced with server-issued tokens.
- There are almost no automated tests yet.

---

## Credits

Originally built in 2022 by the SellHustle team. Revived and maintained by **Miracle Ayodele**.
