FROM node:24.18.0-alpine3.24 AS build

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml svelte.config.js ./

RUN corepack enable \
  && corepack prepare pnpm@11.12.0 --activate \
  && pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

FROM node:24.18.0-alpine3.24 AS runtime

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY --from=build /app/build ./build
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

EXPOSE 8080

CMD ["node", "build"]
