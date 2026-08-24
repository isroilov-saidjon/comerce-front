# Next.js 16 (bun). `dev` — hot reload, `prod` — `next build` natijasi.
#
#   docker build --target dev  -t comerce-front:dev  .
#   docker build --target prod -t comerce-front:prod .

FROM oven/bun:1-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# `next start` shu portni o'qiydi; dev skript esa `-p 3001` bilan keladi.
ENV PORT=3001

FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# --- Dev ---------------------------------------------------------------------
FROM deps AS dev
ENV NODE_ENV=development
COPY . .
EXPOSE 3001
CMD ["bun", "run", "dev"]

# --- Build -------------------------------------------------------------------
# DIQQAT: `NEXT_PUBLIC_*` qiymatlari build vaqtida bundle'ga "qotib qoladi".
# Bu manzil brauzerdan ochiladi, shuning uchun u konteyner nomi emas
# (`http://backend:3000` EMAS), balki tashqaridan ko'rinadigan manzil bo'ladi.
FROM deps AS build
ARG NEXT_PUBLIC_API_URL=http://localhost:3000
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
COPY . .
RUN bun run build

# --- Prod --------------------------------------------------------------------
FROM base AS prod
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/package.json ./
COPY --from=build /app/next.config.ts ./
EXPOSE 3001
CMD ["bun", "run", "start"]
