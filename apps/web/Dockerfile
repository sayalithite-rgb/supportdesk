# ---- build stage ----
FROM node:20-bookworm-slim AS build
WORKDIR /app

# API ki dependencies: web shared validation (zod) use karta hai
COPY apps/api/package.json apps/api/package-lock.json ./apps/api/
RUN cd apps/api && npm ci --ignore-scripts

# Web ki dependencies (Linux ke liye, apps/web ke andar)
COPY apps/web/package.json apps/web/package-lock.json ./apps/web/
RUN cd apps/web && npm ci

# Source code
COPY apps/api/src/validation ./apps/api/src/validation
COPY apps/web ./apps/web

WORKDIR /app/apps/web
ARG VITE_API_BASE_URL=http://localhost:3000
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

# ---- runtime stage ----
FROM nginxinc/nginx-unprivileged:alpine AS runtime
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 8080