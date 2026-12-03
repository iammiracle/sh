# Build from the repo root: the lockfile and workspace file live there.
#   docker build -f apps/storefront/Dockerfile -t sh-storefront .

### DEPENDENCIES ###
FROM node:25-alpine AS deps

WORKDIR /sh

# pnpm version comes from "packageManager" in the root package.json.
RUN corepack enable

# Only the files pnpm needs to install. Code edits won't bust this layer.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/storefront/package.json apps/storefront/

# "...": storefront and its workspace dependencies, not every app.
RUN --mount=type=cache,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @sh/storefront...


### BUILD ###
FROM deps AS build

COPY apps/storefront apps/storefront

# Build-time values: NEXT_PUBLIC_* are written into the JS, and the
# /store/* rewrite to BACKOFFICE_URL is fixed when next build runs.
# API_INTERNAL_URL is read at request time, so it is runtime env (Compose).
ARG NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY
ARG NEXT_PUBLIC_MARKETING_URL
ARG BACKOFFICE_URL
ENV NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=$NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY \
    NEXT_PUBLIC_MARKETING_URL=$NEXT_PUBLIC_MARKETING_URL \
    BACKOFFICE_URL=$BACKOFFICE_URL \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm --filter @sh/storefront build


### RUNTIME ###
# Renders pages on the server, so it needs Node (auth and marketing don't).
FROM node:25-alpine AS runtime

WORKDIR /sh

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# standalone = server.js plus only the node_modules files it imports.
# It leaves out static assets and public/, so those are copied next to it.
COPY --from=build --chown=node:node /sh/apps/storefront/.next/standalone ./
COPY --from=build --chown=node:node /sh/apps/storefront/.next/static apps/storefront/.next/static
COPY --from=build --chown=node:node /sh/apps/storefront/public apps/storefront/public

# The node image ships a non-root "node" user (uid 1000).
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD ["wget", "-qO-", "http://127.0.0.1:3000/api/healthz"]

CMD ["node", "apps/storefront/server.js"]
