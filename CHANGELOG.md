# Changelog

All notable changes to SellHustle are recorded here, newest first.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Releases use [calendar versioning](https://calver.org) in the form `YYYY.MM.DD`, and each release is tagged in git as `vYYYY.MM.DD`.
If there is more than one release on the same day, add a suffix: `YYYY.MM.DD.1`.

## [Unreleased]

### Added
- **ci:** Dependabot covers GitHub Actions, the pnpm workspace, `uv` and Docker images; CodeQL analyzes Python and TypeScript on push, pull request and a weekly schedule; and a scheduled `security` workflow runs `pnpm audit` and `pip-audit` against the lockfiles. `SECURITY.md` documents private vulnerability reporting.

### Security
- **api:** `requestResetPassword` always reports success, so it cannot be used to enumerate registered addresses.
- **auth:** password reset and email verification use single-use tokens in URL fragments on static pages instead of dynamic server paths.
- **web:** browser authentication now uses host-only HttpOnly cookies for both access and refresh tokens. Tokens are never returned in GraphQL JSON or stored in browser storage; the onboarding, backoffice and storefront clients authenticate with `credentials: include`. The auth-code handoff remains for moving between the onboarding origin and each store origin.
- **api:** cookie-authenticated GraphQL mutations require an allowed `Origin` (the API's own origin, or `COOKIE_AUTH_TRUSTED_ORIGINS`, which defaults to the onboarding app); missing/foreign origins get `403`. A request header cannot bypass the check, logout clears both cookies, revokes the database-backed refresh token and records the current access token in the cache until it expires; browser access tokens now last 15 minutes instead of 500.
- **deps:** removed the unused Swiper package from the backoffice (`GHSA-hmx5-qpq5-p643`); `pnpm audit --prod` and `pip-audit --local` report no known vulnerabilities.
- **api:** cache-backed rate limits on GraphQL mutations (stricter limits for login, registration, guest checkout and payment), a 12-field depth limit, a 300-field document limit, and schema introspection disabled when `DEBUG=False`. Production settings now reject open credentialed CORS and non-HTTPS browser origins. Guest orders linked to a customer also require that customer's email alongside the order UUID.
- **repository:** purged the old purchased theme from git history, so the public history contains only the clean-room storefront.
- **storefront:** replaced the purchased Evara theme with an original clean-room UI and removed every template asset, icon font and demo image/copy. The new app covers the catalog, product page, cart, guest/signed-in checkout, Flutterwave payment, customer account and store-specific information pages. This clears the repository for public release; see `docs/licensing.md`.
- **storefront:** removed the unused Font Awesome 5 Pro stylesheet and webfonts (commercial, redistribution-restricted); no icon font is bundled now.
- **storefront:** removed the browser-signed guest-order JWT and the public `NEXT_PUBLIC_JWT_KEY`. Guest checkout now stores only the draft order's unguessable UUID, which the API treats as the guest capability; `getGuestCustomerOrder` no longer requires an email lookup.
- **api:** auth exchange codes are consumed under a cache lock, so two concurrent exchanges cannot both succeed. Added a concurrency regression test.
- **api:** server-owned order currency and pricing. The store currency is used regardless of the client `currency`; a product with no price or a different currency is rejected; shipping is included in `Order.total_price`.
- **api:** Flutterwave webhooks resolve the tenant from `meta.store_uuid` and switch schemas before querying orders/payments. The storefront sends `store_uuid`, `order_uuid` and the Flutterwave `transaction_id`.
- **api:** `DeleteStore` requires the merchant to repeat the store name and drops its schema, preventing an orphaned schema from being reused by a later store with the same subdomain.
- **api:** store creation rejects reserved/oversized subdomains, and owner/schema name are read-only.
- **api:** payment records keep their history when a customer is deleted (`SET_NULL` instead of `CASCADE`).
- **onboarding:** the cross-subdomain SSO exchange code now travels in the URL fragment (`/store/auth#<code>`) instead of the path, so nginx and reverse-proxy access logs never receive it. The backoffice route is `/store/auth` and reads the fragment.

### Changed
- **web:** ESLint is clean (0 errors, 0 warnings) in auth, storefront, backoffice and marketing. The cleanup removed legacy `useEffect` dependency and state-sync findings, `location.href` warnings, static-export `<img>` and accessibility findings, duplicate dependencies and unused expressions.
- **repo:** every hand-written source file is now 250 lines or fewer. API settings, tests and the product/account/order/common modules are packages with re-exports; storefront pages, backoffice tables and the products reducer are split into focused modules. Derived list and profile values are computed during render instead of being copied through state-sync effects.
- **auth:** added the missing password-reset and email-verification pages, fixed the password rule, made phone verification return to sign-in, added a single-flight token refresh, and removed the duplicate landing page, Swiper carousel, template images and CDN fonts.
- **storefront:** added forgot-password and reset-password pages and a single-flight token refresh.
- **backoffice:** added a single-flight token refresh and fixed the favicon path.
- **api:** `/store/auth` is proxied to the storefront, so the onboarding handoff works through the API; the stale token-in-path auth routes were removed.
- **compose:** every container rotates its logs (10 MB × 3); app containers run with `no-new-privileges`, `api` and `worker` use `init`, the worker has a Celery healthcheck and 30 seconds to finish tasks on shutdown.
- **ops:** `scripts/backup.sh` / `scripts/restore.sh` (also `pnpm backup`) dump and restore every tenant schema through the `db` container; restore is destructive and requires `--yes`.
- **ci:** pull requests now build every image without publishing it and run `next build` for each Next.js app, so Dockerfile, config and prerender failures are caught before merge. Workflows cancel superseded runs and have job timeouts.
- **storefront:** redesigned the home page around a full-bleed retail hero, a left masthead with centered search, image-led category tiles, a new-arrivals grid, an editorial brand block, a compact favourites list and a dark footer. The previous split-panel hero was removed.
- **ci:** images are published to GitHub Container Registry (`ghcr.io/iammiracle/...`) instead of Docker Hub. The build workflow authenticates with the built-in `GITHUB_TOKEN` and `packages: write`, so there is no registry token to store or rotate. New packages are private by default; make them public to allow anonymous `docker compose pull`.

### Documentation
- ADR 003 records why identity stays a module in `apps/api` and why `apps/auth` is a static onboarding client, not a separate auth service. `apps/auth/README.md` now explains the boundary and the SSO handoff.

### Fixed
- **api:** refresh no longer bumps `last_jwt_iat`, so two sessions cannot invalidate each other in a loop; `get_base_url` no longer truncates hosts that end in a character from `graphql/`.
- **api:** a guest order UUID remains readable after payment, so the confirmation page shows the confirmed order instead of a "not found" state.
- **api:** added the clean-room storefront's page routes (`/order`, `/about`, `/contact`, `/privacy`, `/terms`) to the Next.js proxy allowlist.
- **api:** order creation set the required `OrderLine.currency` (checkout previously failed with an integrity error); order-line deletion now uses the correct `super()` and recalculates the order.
- **api:** restored the GraphQL fields the storefront and backoffice already query (customer/address/orders, category products, product images and attributes) with explicit allowlists.
- **api:** removed a circular schema import and duplicate `CollectionProductInput`; full Ruff check now passes.
- **frontend:** regenerated GraphQL types from the API schema; storefront payment verification sends the required Flutterwave transaction ID; removed dead `products: []` inputs and unused dependencies (`jose`, `twilio`, `net`, `@react-native-async-storage/async-storage`, `rc-drawer`, unused `sharp`). Added a `pnpm smoke` health-check script and frontend type checks in CI.
- **ci:** API workflow runs Ruff over `apps/api` and the full Django test suite, including tenant-schema order/payment tests and a frontend `.gql` contract test.

## [2026.11.10] - 2026-11-10

CI: every push to `main` lints the Next.js apps, then builds and pushes each changed app's image with GitHub Actions. Verified on images `20261110-0996611`.

### Added
- **CI:** `.github/workflows/_build.image.yml`, a reusable workflow that builds one image for amd64 and arm64 and pushes it to Docker Hub as `<YYYYMMDD>-<short hash>` and `latest`. Each app has a small workflow that passes its image name, build context, Dockerfile and build arguments. A workflow runs when its app's files change (or by hand), so one app's change does not rebuild the others. Docker Hub credentials are repository secrets passed by name, `NEXT_PUBLIC_*` values are repository variables, and layers are cached per image (`type=gha`).
- **CI:** `.github/workflows/_lint.node.yml` runs ESLint for one Next.js app. In each app's workflow the image build waits for it (`needs: lint`), and pull requests are linted but never publish an image.
- **marketing:** ESLint and a `lint` script, like the other Next.js apps.

### Changed
- **Next.js apps:** one name per value across all apps, so the same variable always holds the same thing. `NEXT_PUBLIC_API_URL` is the API's public GraphQL endpoint (the backoffice called it `NEXT_PUBLIC_PUBLIC_API_URL`), `NEXT_PUBLIC_AUTH_URL` is the auth app without a trailing slash (auth called its own address `NEXT_PUBLIC_PRODUCTION_URL`, and the backoffice needed a trailing slash), `NEXT_PUBLIC_MARKETING_URL` is the marketing site (the storefront called it `NEXT_PUBLIC_PLATFORM_URL`), and the storefront's `NEXT_PUBLIC_PUBLIC_KEY` is now `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY`. The store endpoint `/graphql/` in the storefront and backoffice is no longer a variable: it has to be a relative path to reach the right store, so it is written in the code. Local `.env.local` files need the same renames.
- **api:** the image drops the test suites that packages ship with (about 35 MB).
- Workflows are named after their app (`api`, `auth`, ...).

### Fixed
- **auth, storefront, backoffice, marketing:** all ESLint errors (298 across the four apps). Most were `any` types, hooks called under a non-hook name, and state copied from props inside an effect. In the backoffice, `react-hooks/set-state-in-effect` warns instead of failing for 14 places that keep an editable copy of fetched data. These changes were checked by lint, type-check and build, not yet by hand in a browser.

### Removed
- **marketing:** an unused 10 MB image in `public/`.

## [2026.11.07] - 2026-11-07

Containerised: every app has its own image (multi-arch, amd64 + arm64, tagged `<YYYYMMDD>-<short hash>`), and `docker compose up` runs the whole stack from the registry: marketing, auth, API, Celery worker, migrations, storefront, backoffice, PostgreSQL and Redis. Verified locally on images `20261107-b93abfa` and `20261107-11c6db6`.

### Added
- **api:** production `Dockerfile`, built in two stages. The build stage installs dependencies with uv from `uv.lock` (`uv sync --no-dev`, lock files bind-mounted so code edits don't trigger a dependency reinstall) and includes `build-essential`, because `autobahn` (pulled in by daphne) has no Python 3.15 wheel and compiles from source. The runtime stage gets only the finished virtual environment and the source, so no compiler ships in the image. It adds `libmagic1`, which python-magic (used by django-versatileimagefield) loads at runtime. It runs as a non-root `app` user and serves the ASGI app with daphne on `0.0.0.0:8000` (django-nextjs needs ASGI, so gunicorn's WSGI workers are not an option). `collectstatic` runs at build time with `.env.example` bind-mounted as `.env` for that step only, so the image contains no real secrets.
- **api:** `.dockerignore` keeps the local `.venv` (macOS binaries), `.env`, `db.sqlite3`, `media/`, `staticfiles/`, `.git` and `fixtures/` (a superuser account) out of the build context and the image.
- **api:** `manage.py setup`, an idempotent first-run command: it creates the public tenant with a domain taken from `DOMAIN` (without the port, since django-tenants matches on the hostname alone), and a superuser from `DJANGO_SUPERUSER_EMAIL` / `DJANGO_SUPERUSER_PASSWORD` if none exists. It is idempotent so it can run on every start: built-in `create_tenant` and `createsuperuser` fail when the record already exists, and `|| true` would also hide real failures such as an unreachable database. The superuser is required, not optional: `tenant/signals.py` copies it into every new store, so on an empty database the first store sign-up crashed.
- **api:** `django-stubs` as a dev dependency, so editors type-check Django code. It is not installed in the image (`uv sync --no-dev`).
- `docker-compose.yml` runs the API from a pushed image (`API_IMAGE:API_TAG` from `.env`, so deploying or rolling back means changing one value) and adds a one-off `migrate` service that runs `migrate_schemas` and then `setup`. `api` starts only after `migrate` exits successfully (`service_completed_successfully`), so it never runs against a half-migrated database, and migrations run once rather than once per API replica. Inside Compose the API reaches Postgres and Redis by service name. The Postgres volume is now named `sh-pg-data`.
- `docker-compose.yml` adds a Celery `worker` service from the same image. Without it, emails (`account/tasks.py`) and ImageKit uploads (`product/signals.py`) were queued in Redis and never ran, while requests still returned 200. The command uses exec form, so Celery is PID 1 and gets Docker's SIGTERM for a warm shutdown (finish the current task, then exit) instead of being killed through `sh`. `--concurrency=2` caps the prefork processes, which otherwise default to one per CPU core, each loading Django; this matters on a Raspberry Pi.
- **auth:** Docker image. `next.config.js` uses `output: "export"`: auth renders nothing on the server, so the build is plain HTML/JS served by `nginx-unprivileged` (56 MB, non-root, no Node at runtime) instead of a Node server. It is built from the repo root (`-f apps/auth/Dockerfile .`) because the pnpm lockfile and workspace file live there; `pnpm install --filter @sh/auth...` installs only auth's dependencies, and `Dockerfile.dockerignore` (read instead of a root `.dockerignore`) keeps the other apps out of the build context. `NEXT_PUBLIC_*` values are build arguments, since Next.js writes them into the JavaScript at build time. `images.unoptimized` is set (image optimisation needs the Next.js server), the sitemap is written to `out/`, and `nginx.conf` turns off absolute redirects: otherwise `/login` redirected to the container's port 8080 instead of the port the browser used. Compose runs it as the `auth` service on port 3001 from `AUTH_IMAGE:AUTH_TAG`.
- **marketing:** Docker image, same pattern as auth: static export on `nginx-unprivileged` (71 MB), built from the repo root. Its build argument is `NEXT_PUBLIC_ASSETS_URL` (without it every image path became `undefined/...`). Compose runs it as the `marketing` service on port 3000 from `MARKETING_IMAGE:MARKETING_TAG`.
- Marketing and auth now link to each other: "Start your Hustle" and "Get started free" go to auth's `/register/`, "Login to Store" to `/login/` (`NEXT_PUBLIC_AUTH_URL`), and the logo on auth pages goes back to the marketing site (`NEXT_PUBLIC_MARKETING_URL`). These buttons all pointed to `#` before.
- **storefront, backoffice:** Docker images. Unlike auth and marketing these run a Node server (`output: "standalone"`, `node server.js`, non-root `node` user, about 240 and 216 MB): the storefront renders pages per request (`getServerSideProps`), and the backoffice needs `redirects()`, `basePath: '/store'` and a dynamic `/auth/[token]` page, which a static export can't serve. `outputFileTracingRoot` points at the repo root, because pnpm keeps packages in the root `node_modules`. The storefront's `BACKOFFICE_URL` is a build argument: Next.js resolves rewrites at build time (they end up in `routes-manifest.json`). `API_INTERNAL_URL` is read per request, so it stays runtime config in Compose (`http://api:8000/graphql/`).
- `docker-compose.yml` runs `storefront` and `backoffice` with no published ports: browsers reach them only through the API. The API now points at them by service name (`http://storefront:3000`, `http://backoffice:3000`), so the stack no longer depends on `host.docker.internal`, and `NEXTJS_URL` / `NEXTJS_BACKOFFICE_URL` are gone from the root `.env`.

### Changed
- **dashboard → backoffice:** `apps/dashboard` is now `apps/backoffice` (`@sh/backoffice`, `pnpm dev:backoffice`). "Dashboard" is one page of the merchant admin, not the whole app; `storefront` (shoppers) and `backoffice` (merchants) now describe the two sides of a store. The API's `NEXTJS_DASHBOARD_URL` becomes `NEXTJS_BACKOFFICE_URL`, and the storefront's `STORE_URL`, which pointed at this app, becomes `BACKOFFICE_URL`. The `/store/...` URLs merchants use are unchanged.
- Dev ports: marketing moves to 3000 and the dashboard to 3003. Marketing is the entry point (website → sign-up → store), so it gets the first port in Compose and in development. Updated everywhere the ports are configured: `dev` scripts, `NEXTJS_DASHBOARD_URL`, `PUBLIC_SITE_URL`, and the storefront's `STORE_URL` / `NEXT_PUBLIC_PLATFORM_URL`.
- Node packages renamed from `@sellhustle/<app>` to `@sh/<app>`, matching the codename used for the repo folder, the images (`sh-api`), the network and the volume. Use `pnpm --filter @sh/<app> ...`; the `pnpm dev:*` scripts are unchanged.
- **api:** Dockerfile cleanup. uv is pinned to `0.13.7` instead of `latest`, so the same commit always builds with the same uv. The build stage's environment is trimmed to the five `UV_*` settings `uv sync` uses: `UV_CACHE_DIR` pointed away from the cache mount (so the cache was never reused), and the hash flags only apply to `uv pip`. `ARG PORT` is gone, because `CMD` always binds 8000; the image now simply exposes 8000.
- README: "Running locally" now covers running the whole stack with Docker (services, image tags, build-and-push command) and running the API on the host with only `db` and `redis` in Docker. `apps/api/README.md` is rewritten for uv, `migrate_schemas` and `setup`; it still described Python 3.8, virtualenv and pip.

### Fixed
- **api:** `.env.example` values are no longer quoted. django-environ strips quotes, but `docker run --env-file` keeps them as part of the value, so a `.env` copied from the example broke in a container: `ALLOWED_HOSTS='*'` became the literal string `'*'`, and django-tenants answered every request with a 404. The file now says not to quote values.
- **api:** the Makefile ran `venv/bin/python`, which no longer exists since the move to uv. It now uses `uv run`, and gains `setup`, `check` and a working `worker` target.

### Removed
- **marketing:** leftovers from the old deployment: `bitbucket-pipelines.yml` (built on Node 16 and deployed with rsync and pm2 to a server that no longer exists), `app.json` (Google Cloud Run deploy-button config), the 2022 Dockerfile and its `.dockerignore`, and the `create-next-app` sample route `pages/api/hello.ts` (a static export can't serve API routes).

## [2026.11.05.1] - 2026-11-05

Baseline: every app runs end to end on current versions (Python 3.15, Django 6.1, Next.js 16, React 19, PostgreSQL 18), with config from the environment, ahead of containerisation. Merchant flow verified locally: sign-up → phone code → store creation → store dashboard → storefront.

### Added
- **api:** development-only WebSocket proxy for Next.js hot reload (`shbackend/dev_proxy.py`). Pages are served through Django, so the browser opens `/_next/hmr` against Django, which only speaks HTTP. In `DEBUG`, `asgi.py` wraps the app so that `/store/_next/*` goes to the dashboard (`NEXTJS_DASHBOARD_URL`) and other `/_next/*` paths go to the storefront (`NEXTJS_URL`). `websockets` is now a direct dependency.
- **api:** runs under ASGI. `daphne` is added first in `INSTALLED_APPS`, so `runserver` serves ASGI, and `ASGI_APPLICATION` is set. django-nextjs 3 only provides an async renderer and forwards `Connection`/`Keep-Alive` headers, which WSGI forbids ("Hop-by-hop header ... not allowed"). The `nextview` proxy view is now `async`.
- **api:** configurable phone verification backend (`PHONE_VERIFICATION_BACKEND`). `twilio` (the default) sends real SMS. `console` sends nothing: it logs the code and accepts `PHONE_VERIFICATION_DEMO_CODE` (default `123456`), so sign-up works locally without a Twilio account. The API refuses to start with `console` when `DEBUG=False`. Twilio credentials are now optional unless the Twilio backend is used.
- **pnpm workspace** for all Next.js apps: one `pnpm-lock.yaml` at the repo root replaces three `yarn.lock` files and one `package-lock.json`. The root `package.json` pins pnpm (`packageManager`) and adds scripts (`pnpm dev:dashboard`, `pnpm build`, `pnpm services:up`, ...). Packages are renamed consistently to `@sellhustle/<app>`. Install scripts are allowed only where they are needed (`allowBuilds`): swiper's donation banner and @parcel/watcher's native fallback are denied.
- `docker-compose.yml` with the local backing services: PostgreSQL 18 (named volume, `pg_isready` health check) and Redis 8 (`redis-cli ping` health check). Credentials come from a root `.env` (`.env.example` committed). The apps still run on the host and connect through `DATABASE_URL` / `CELERY_BROKER_URL`. Homebrew's PostgreSQL 14 is below Django 6.1's minimum of 15.
- **api:** `Brewfile` declaring macOS system dependencies (`libmagic`, `uv`), and a "System dependencies" section in the README with install commands per OS. `libmagic` is a C library required by python-magic, so uv cannot install it.
- **auth, dashboard, storefront:** `.env.example` files documenting every environment variable each app reads. These apps had none before.

### Changed
- Removed hardcoded environment-specific values (12-factor III): the Flutterwave API URL (`FLW_API_BASE_URL`), email links, image assets and support address (`PUBLIC_SITE_URL`, `EMAIL_ASSETS_BASE_URL`, `SUPPORT_EMAIL`), marketing image URLs (`NEXT_PUBLIC_ASSETS_URL`), the storefront footer link (`NEXT_PUBLIC_PLATFORM_URL`), and the localhost default for `NEXTJS_DASHBOARD_URL`. The storefront's unused template fetch helpers, which pointed at `evara-nextjs.vercel.app`, were deleted.
- Each app now has its own dev port: dashboard 3000, auth 3001, storefront 3002, marketing 3003, api 8000. auth was on 5000, which macOS AirPlay Receiver occupies, and marketing and dashboard both defaulted to 3000. Only the `dev` scripts set ports; `next start` still reads `PORT` from the environment for containers.
- **marketing:** upgraded Next.js 13 → 16.4, React 18 → 19.3 and TypeScript 4.7 → 5.9. Headless UI 1 → 2, framer-motion 7 → 14 and sharp 0.31 → 0.35 moved because their old versions did not support React 19 / Next 16. `next.config.js` changes: `images.domains` became `remotePatterns`, the removed `swcMinify` was dropped, and quality 100 is now allowed explicitly. Tailwind stays on v3.
- **auth:** upgraded Next.js 12 → 16.4, React 18 → 19.3 and TypeScript 4.7 → 5.9. These moved because their old versions did not support React 19: antd 4 → 6 (CSS-in-JS, `reset.css` replaces `antd.css`), Redux Toolkit 1 → 2 with react-redux 9 and redux 5, Apollo Client to 3.14, swiper 8 → 14 and ESLint 8 → 9 (flat config, because `next lint` was removed). Removed the child `<a>` inside `next/link` and migrated `next/image` props.
- **dashboard:** upgraded Next.js 12 → 16.4, React 18 → 19.3 and TypeScript 4.7 → 5.9. antd 4 → 6 runs in static-CSS mode (`zeroRuntime`), so styles are still server-rendered with no flash. The antd APIs it no longer accepts were migrated: Modal/Drawer `visible` → `open`, Dropdown `overlay` → `popupRender`, Tabs `TabPane` → `items`, `bodyStyle` → `styles`. Redux Toolkit 1 → 2 (react-redux 9, redux 5), Apollo Client to 3.14, ESLint 9 with a flat config. Fixed `next/link` and `next/image` usage across 24+ files.
- **storefront:** upgraded Next.js 12 → 16.4, React 18 → 19.3 and TypeScript 4.8 → 5.9. These moved because their old versions break on React 19: react-toastify 9 → 11, react-content-loader 6 → 7 and react-responsive-modal 6 → 8 (they relied on `defaultProps` on function components, which React 19 drops), plus Redux Toolkit 2 with react-redux 9 and Flutterwave 1.3.3. Removed the child `<a>` inside `next/link` in 36 files (mostly with `@next/codemod`).
- **api:** upgraded to Python 3.15, Django 6.1, graphene 3 and psycopg 3, with dependencies managed by uv (`pyproject.toml` + `uv.lock` replace pip-tools' `requirements.in`/`.txt`). Removed Django APIs were replaced (`ugettext_lazy` → `gettext_lazy`, `force_text` → `force_str`), `django.contrib.postgres` was added for `ArrayField`/`SearchVectorField`, and graphene 3 now gets `Decimal` (not float) defaults. `django-heroku` was dropped and `dj-database-url`/`pytz` are declared explicitly (both used to arrive only through other packages).
- **api:** migrated to imagekitio v5 (`client.files.upload`, response attributes instead of dicts). v5's `base_url` is the API host, so it is no longer set to the image delivery endpoint.
- **api:** moved the env example to `apps/api/.env.example` and the local file to `apps/api/.env` (previously `shbackend/.env_example` / `shbackend/.env`), matching the other apps. `settings.py` now loads it explicitly from `BASE_DIR / ".env"` instead of relying on django-environ's caller-relative default.

### Removed
- **auth:** the WordPress-backed blog (`/blog`, `/blog/[slug]`), inherited from the 2022 code. A blog does not belong in the sign-up/login app, and it made the app depend on an external WordPress server. Removed its pages, components, Redux slice, generated WPGraphQL types, the second Apollo endpoint, `NEXT_PUBLIC_WP_URI`, the `wpcodegen` script and the image hosts only it used. The generated `sitemap*.xml` / `robots.txt` are no longer committed (next-sitemap writes them on every build).
- **dashboard:** `eslint-config-standard` and its plugins (ESLint 8 only, so `npm install` failed with a peer conflict). The dashboard's ESLint config now matches the storefront's: Next.js core-web-vitals and TypeScript rules plus Prettier. `eslint-config-prettier` was upgraded to 10 for its flat-config export.
- **api:** `django-inlinecss` (abandoned since 2019; it imports `smart_text`, which Django 4.0 removed). Email CSS is now inlined with the maintained `css-inline` library through a new `common/email.py` helper (`send_templated_email`) shared by all account emails.
- **dashboard, storefront:** husky and lint-staged. They ran from the app folder, but `.git` lives at the monorepo root. Git hooks will be set up once, at the root.
- **storefront:** `node-sass` (deprecated; does not build on current Node), replaced by `sass`. Also removed unused packages: react-toast-notifications, react-img-zoom, select2, redux-devtools-extension, and standalone redux/redux-thunk (bundled in Redux Toolkit).

### Fixed
- **storefront:** each store's site now shows that store's data. Pages used `getStaticProps` (rendered once, at build time, for no particular store) against a fixed `localhost:8000` API URL, which is the public schema, so every store returned "Page Not Found", and client-side navigation failed with "attempted to hard navigate to the same URL". Pages now use `getServerSideProps`: Django forwards the store host as `X-Forwarded-Host`, the storefront passes it to the API from a per-request Apollo client (`API_INTERNAL_URL`; a shared server cache would leak data between stores), and the API resolves the tenant from it (`USE_X_FORWARDED_HOST`, only behind a trusted proxy). Browser requests use the relative `/graphql/`. The DEBUG proxy now also forwards HTTP `/_next/*` with the host and real status codes; django-nextjs's dev proxy dropped the host and turned 404s into 500s.
- **api:** CORS allowed every origin (`CORS_ORIGIN_ALLOW_ALL = True`) together with credentials, so any website could make logged-in requests to the API. Origins now come from `CORS_ALLOWED_ORIGINS` plus `CORS_ALLOWED_ORIGIN_REGEXES` (store subdomains), and allow-all defaults to off.
- **api:** `upload_image` returned `None` after a partial imagekitio migration, so every image upload (store logo/favicon/banner, product and category images) would crash on `_id, url = upload_image(...)`. It returns `(file_id, url)` again and accepts filesystem paths as well as uploaded files.
- **dashboard:** `NEXT_PUBLIC_API_URL` is now the relative `/graphql/`. The absolute `http://localhost:8000/graphql/` sent every store's dashboard requests to the public schema, which has no product or order tables, because django-tenants selects the schema from the request host. Relative, the request goes to the host the dashboard is served from (`<store>.localhost:8000`).
- **api:** account emails sent their HTML as the plain-text body too, so text-only clients and spam filters saw raw tags. The plain-text part is now generated from the HTML with tags stripped.
- **marketing:** hero images declared `sizes="100vw"` but render as fixed 170 px circles, so browsers downloaded screen-width images. They now declare `sizes="170px"`.
- **api:** `.env_example` was missing six variables that `settings.py` reads (`CORS_ALLOWED_ORIGINS`, `DEFAULT_AUTH_URL`, `FLW_SECRET_KEY`, `DEFAULT_MAX_DIGITS`, `DEFAULT_DECIMAL_PLACES`, and `NEXTJS_URL` pointed at the wrong app). Each variable is now commented with where to get its value.
- **storefront:** the build no longer requires the API to be running. Product pages fall back to on-demand rendering, and global data failures use the existing `notFound` + revalidate path.
- **storefront:** the wishlist and list-view "add to cart" buttons imported actions from empty legacy template files, so they did nothing. They now use the app's Redux Toolkit slice actions.

## [2026.11.05] - 2026-11-05

The project is brought back from the 2022 Bitbucket repositories into a single monorepo.

### Added
- Monorepo with a root `.gitignore` covering secrets, dependencies, build output, local data and OS/editor files.
- Import of the five 2022 repositories, with each folder's source commit recorded in the import commit:
  `shcustomer-backend@e899f84`, `shfrontend@daf48bc`, `shstorefront@32bbf69`, `sh-prev@0e38dd8` (branch `fixes`), `sh@0afbdcd`.
- This README and changelog.

### Changed
- Moved all apps under `apps/` and renamed them by role: `api`, `dashboard`, `storefront`, `auth`, `marketing`.
- `auth` is taken from the old `fixes` branch instead of `master`, because `master` called the `createTenant` mutation, which the backend had removed. `fixes` uses `createStore`.

### Fixed
- **api:** `settings.py` was listed in the backend's `.gitignore`, so a fresh clone could not start. It is now tracked; all secrets in it are read from environment variables.

### Security
- The old git history was **not** imported. It contains a committed Twilio credential (2022) and personal details of former contributors.

[Unreleased]: #unreleased
[2026.11.10]: #20261110---2026-11-10
[2026.11.07]: #20261107---2026-11-07
[2026.11.05.1]: #2026110501---2026-11-05
[2026.11.05]: #20261105---2026-11-05
