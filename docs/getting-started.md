# Como rodar o projeto

## Pré-requisitos

- Node.js 24 (versão em `.nvmrc`; o mínimo é 20.9)
- Uma chave gratuita da REST Countries: crie a conta em <https://restcountries.com/sign-up>

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

```bash
RESTCOUNTRIES_API_KEY=sua-chave
```

A chave é lida só no servidor e nunca vai para o navegador. Sem ela, o app usa a chave demo `rc_live_demo`, que devolve **apenas um país de exemplo (Canadá)**. Serve para desenvolver a interface, mas não para produção.

## Scripts

| Comando                           | O que faz                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`                     | servidor de desenvolvimento em <http://localhost:3000>                        |
| `npm run build` / `npm start`     | build de produção e servidor                                                  |
| `npm run lint`                    | ESLint                                                                        |
| `npm run typecheck`               | gera os tipos das rotas e roda `tsc`                                          |
| `npm test`                        | testes de unidade (Vitest)                                                    |
| `npm run test:storybook`          | testes das stories no Chromium (rode antes `npx playwright install chromium`) |
| `npm run storybook`               | Storybook em <http://localhost:6006>                                          |
| `npm run build-storybook`         | Storybook estático em `storybook-static/`                                     |
| `npm run format` / `format:check` | Prettier (com ordenação das classes do Tailwind)                              |

## Docker

```bash
npm run makefile       # Linux/macOS
npm run makefile-win   # Windows
```

Os dois scripts rodam `docker compose`, que constrói a imagem standalone e sobe o container `country-explorer-frontend` na porta 3000, lendo a chave do `.env.local`. Para rodar sem compose:

```bash
docker build -t country-explorer-frontend .
docker run --rm -p 3000:3000 -e RESTCOUNTRIES_API_KEY=sua-chave country-explorer-frontend
```

## Deploy (Netlify)

1. Em **Site configuration → Environment variables**, crie `RESTCOUNTRIES_API_KEY` com a sua chave.
2. Comando de build: `npm run build`. O Netlify detecta o Next.js e configura o resto.
3. Na CI do GitHub, crie o secret `RESTCOUNTRIES_API_KEY` se quiser que o build use dados reais. Sem ele, a CI usa a chave demo.

## Cota da API

O plano gratuito permite 1.000 requisições por mês. Com o cache de 24 h, o app faz cerca de 3 por dia: uma por página de 100 países. O servidor de desenvolvimento sem cache e cada revalidação também contam. Se precisar forçar dados novos antes das 24 h, faça um novo deploy.
