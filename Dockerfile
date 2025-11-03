# -------- 1) deps (dev + prod) --------
    FROM node:22-alpine AS deps
    WORKDIR /app
    # native deps for sharp/esbuild; git for some plugins
    RUN apk add --no-cache python3 make g++ libc6-compat git
    COPY package.json package-lock.json ./
    RUN npm ci
    
    # -------- 2) build (admin) --------
    FROM node:22-alpine AS build
    WORKDIR /app
    RUN apk add --no-cache vips-dev
    COPY --from=deps /app/node_modules ./node_modules
    COPY . .
    ENV NODE_ENV=production
    # Build admin (needs dev deps available from the deps stage we copied)
    RUN npm run build
    
    # -------- 3) prod deps only --------
    FROM node:22-alpine AS prod-deps
    WORKDIR /app
    RUN apk add --no-cache python3 make g++ libc6-compat
    COPY package.json package-lock.json ./
    # install ONLY production dependencies for the runtime image
    RUN npm ci --omit=dev
    
    # -------- 4) runtime --------
    FROM node:22-alpine
    WORKDIR /srv/app
    RUN apk add --no-cache vips-dev
    ENV NODE_ENV=production
    # bring in prod-only node_modules and the built app
    COPY --from=prod-deps /app/node_modules ./node_modules
    COPY --from=build /app ./
    # run as non-root
    RUN addgroup -S strapi && adduser -S strapi -G strapi && chown -R strapi:strapi /srv/app
    USER strapi
    EXPOSE 1337
    CMD ["npm","run","start"]
    