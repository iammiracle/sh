# Build from the repo root: the lockfile and workspace file live there.
#   docker build -f apps/auth/Dockerfile -t sh-auth .

### DEPENDENCIES ###
FROM node:24-alpine AS deps

WORKDIR /sh

# pnpm version comes from "packageManager" in the root package.json.
RUN corepack enable

# Only the files pnpm needs to install. Code edits won't bust this layer.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/auth/package.json apps/auth/

# "...": auth and its dependencies, not every app in the workspace.
RUN --mount=type=cache,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @sh/auth...


### BUILD ###
FROM deps AS build

COPY apps/auth apps/auth

# NEXT_PUBLIC_* values are written into the JS at build time,
# so they are build args, not runtime env.
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_AUTH_URL
ARG NEXT_PUBLIC_MARKETING_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_AUTH_URL=$NEXT_PUBLIC_AUTH_URL \
    NEXT_PUBLIC_MARKETING_URL=$NEXT_PUBLIC_MARKETING_URL \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm --filter @sh/auth build


### RUNTIME ###
# Static files only: nginx, no Node. Runs as non-root on port 8080.
FROM nginxinc/nginx-unprivileged:1.31-alpine AS runtime

COPY apps/auth/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /sh/apps/auth/out /usr/share/nginx/html

# The base image already runs as nginx (uid 101); stated here so it's visible.
USER nginx

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD ["wget", "-qO-", "http://127.0.0.1:8080/healthz"]
