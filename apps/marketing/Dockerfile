# Build from the repo root: the lockfile and workspace file live there.
#   docker build -f apps/marketing/Dockerfile -t sh-marketing .

### DEPENDENCIES ###
FROM node:24-alpine AS deps

WORKDIR /sh

# pnpm version comes from "packageManager" in the root package.json.
RUN corepack enable

# Only the files pnpm needs to install. Code edits won't bust this layer.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/marketing/package.json apps/marketing/

# "...": marketing and its dependencies, not every app in the workspace.
RUN --mount=type=cache,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @sh/marketing...


### BUILD ###
FROM deps AS build

COPY apps/marketing apps/marketing

# NEXT_PUBLIC_* values are written into the JS at build time,
# so they are build args, not runtime env.
ARG NEXT_PUBLIC_ASSETS_URL
ARG NEXT_PUBLIC_AUTH_URL
ARG NEXT_PUBLIC_MARKETING_URL
ENV NEXT_PUBLIC_ASSETS_URL=$NEXT_PUBLIC_ASSETS_URL \
    NEXT_PUBLIC_AUTH_URL=$NEXT_PUBLIC_AUTH_URL \
    NEXT_PUBLIC_MARKETING_URL=$NEXT_PUBLIC_MARKETING_URL \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm --filter @sh/marketing build


### RUNTIME ###
# Static files only: nginx, no Node. Runs as non-root on port 8080.
FROM nginxinc/nginx-unprivileged:1.31-alpine AS runtime

COPY apps/marketing/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /sh/apps/marketing/out /usr/share/nginx/html

# The base image already runs as nginx (uid 101); stated here so it's visible.
USER nginx

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD ["wget", "-qO-", "http://127.0.0.1:8080/healthz"]
