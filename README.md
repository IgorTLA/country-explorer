# Country Explorer

Explore os países do mundo: busque por nome, capital ou código, filtre por região, abra a página de cada país (bandeira e suas cores, idiomas, moedas, fusos e vizinhos) e guarde os seus favoritos.

🌐 **Demo:** <https://countriexplorer.netlify.app/>

## Funcionalidades

- **Lista de países** renderizada no servidor, com busca que ignora acentos (nome, nome oficial, capital ou código), filtro por região e ordenação por nome ou população
- **Filtros na URL** (`/countries?q=brasil&region=Americas`), prontos para compartilhar
- **Página do país** com fatos, faixa com as cores da bandeira, vizinhos com links e links externos
- **Favoritos** salvos no navegador, sincronizados entre abas, com "desfazer" ao remover
- **Acessível**: navegação completa pelo teclado, rótulos para leitores de tela e contraste verificado nos testes
- **Modo escuro** automático, seguindo o sistema

## Stack

Next.js 16 (App Router, Server Components) · React 19 · TypeScript · Tailwind CSS v4 · TanStack Query · zod · sonner · Vitest + Testing Library · Storybook 11 · GitHub Actions · Docker

Os dados vêm da [REST Countries v5](https://restcountries.com/docs).

## Começando

```bash
npm install
cp .env.example .env.local   # coloque sua RESTCOUNTRIES_API_KEY
npm run dev
```

Sem a chave, o app roda com a chave demo da REST Countries, que devolve apenas um país de exemplo.

## Documentação

- [Como rodar, scripts, Docker e deploy](docs/getting-started.md)
- [Arquitetura, fluxo de dados e estrutura de pastas](docs/architecture.md)
- [Glossário do domínio](GLOSSARY.md)
- [Decisões de arquitetura (ADRs)](docs/adr)
- Componentes: `npm run storybook`
- [Histórico de mudanças](CHANGELOG.md)
