# Build from the repo root: the lockfile and workspace file live there.
#   docker build -f apps/backoffice/Dockerfile -t sh-backoffice .

### DEPENDENCIES ###
FROM node:24-alpine AS deps

WORKDIR /sh

# pnpm version comes from "packageManager" in the root package.json.
RUN corepack enable

# Only the files pnpm needs to install. Code edits won't bust this layer.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backoffice/package.json apps/backoffice/

# "...": backoffice and its workspace dependencies, not every app.
RUN --mount=type=cache,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @sh/backoffice...


### BUILD ###
FROM deps AS build

COPY apps/backoffice apps/backoffice

# NEXT_PUBLIC_* values are written into the JS at build time,
# so they are build args, not runtime env.
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_AUTH_URL
ARG NEXT_PUBLIC_GOOGLE_PLACES_API
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_AUTH_URL=$NEXT_PUBLIC_AUTH_URL \
    NEXT_PUBLIC_GOOGLE_PLACES_API=$NEXT_PUBLIC_GOOGLE_PLACES_API \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm --filter @sh/backoffice build


### RUNTIME ###
# Renders pages on the server, so it needs Node (auth and marketing don't).
FROM node:24-alpine AS runtime

WORKDIR /sh

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# standalone = server.js plus only the node_modules files it imports.
# It leaves out static assets and public/, so those are copied next to it.
COPY --from=build --chown=node:node /sh/apps/backoffice/.next/standalone ./
COPY --from=build --chown=node:node /sh/apps/backoffice/.next/static apps/backoffice/.next/static
COPY --from=build --chown=node:node /sh/apps/backoffice/public apps/backoffice/public

# The node image ships a non-root "node" user (uid 1000).
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD ["wget", "-qO-", "http://127.0.0.1:3000/store/api/healthz"]

CMD ["node", "apps/backoffice/server.js"]
