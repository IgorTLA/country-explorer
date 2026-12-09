#!/usr/bin/env bash
# Recria a imagem e sobe o container com docker compose.
# A chave da API é lida do .env.local (veja .env.example).
set -euo pipefail

docker compose down --remove-orphans
docker compose build --no-cache
docker compose up -d

echo "Country Explorer rodando em http://localhost:3000"
