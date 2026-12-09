@echo off
:: Recria a imagem e sobe o container com docker compose.
:: A chave da API e lida do .env.local (veja .env.example).

docker compose down --remove-orphans
docker compose build --no-cache
docker compose up -d

echo Country Explorer rodando em http://localhost:3000
pause
