# syntax=docker/dockerfile:1

# Etapa 1: dependências (todas, pois o build precisa das de desenvolvimento)
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Etapa 2: build no modo standalone (gera .next/standalone com só o necessário)
FROM node:24-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Etapa 3: imagem final mínima, sem node_modules completo, rodando sem root
FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000

# A chave da API é lida em tempo de execução: docker run -e RESTCOUNTRIES_API_KEY=...
CMD ["node", "server.js"]
