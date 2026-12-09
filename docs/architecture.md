# Arquitetura

Como o Country Explorer está organizado, de onde vêm os dados e onde mexer para cada tipo de mudança. Para o vocabulário do domínio, veja o [GLOSSARY.md](../GLOSSARY.md). Para o porquê das decisões menos óbvias, veja [docs/adr](./adr).

## Visão geral

O app usa o App Router do Next.js 16. As páginas são **Server Components**: buscam os dados no servidor, e o navegador recebe HTML pronto. Só as partes interativas são **Client Components**: busca, filtros, botão de favorito, navegação e a página de favoritos.

```mermaid
flowchart LR
  API[(REST Countries v5)] -- "3 páginas de 100, Bearer key" --> Client["features/countries/api/client.ts<br/>(server-only)"]
  Client -- "fetch com cache de 24 h" --> Queries["queries.ts<br/>getAllCountries · getCountryByCode · getCountriesByCodes"]
  Queries --> ListPage["/countries<br/>(Server Component)"]
  Queries --> DetailPage["/countries/[code]<br/>(Server Component)"]
  Queries --> Route["/api/countries?codes=<br/>(Route Handler)"]
  ListPage -- "CountrySummary[]" --> Explorer["CountryExplorer<br/>(Client: busca, região, ordenação)"]
  Route -- JSON --> Favorites["FavoritesView<br/>(Client: TanStack Query)"]
  Storage[(localStorage<br/>favorites)] <--> Store["favorites/store.ts<br/>useSyncExternalStore"]
  Store --> Favorites
  Store --> Button["FavoriteButton / contador no cabeçalho"]
```

## Fluxo de dados

1. **Lista de países.** `getAllCountries()` busca a primeira página (100 países) para descobrir o total e pede as demais em paralelo. Cada resposta é validada com zod e convertida pelo `mapCountry` no modelo `Country` da aplicação. O `fetch` fica em cache por 24 h (`revalidate`), e o `cache()` do React evita repetir a busca dentro da mesma renderização. Por quê: [ADR 0001](./adr/0001-lista-inteira-em-cache-e-busca-no-cliente.md).
2. **Busca e filtros.** A página `/countries` envia ao cliente só os `CountrySummary` (versão enxuta). O `CountryExplorer` filtra em memória com `filterCountries()`: sem acentos, por nome, nome oficial, capital ou código, mais região e ordenação. Os filtros vão para a URL (`?q=&region=&sort=`) com debounce de 300 ms, então o link pode ser compartilhado. Nenhuma tecla gera chamada à API.
3. **Página do país.** `/countries/[code]` lê o país da mesma lista em cache, gera os metadados (título e imagem para redes sociais) e chama `notFound()` para códigos inexistentes. Os vizinhos são resolvidos pelos códigos em `borders`. O endereço antigo, `/country/:code`, redireciona para cá.
4. **Favoritos.** `favorites/store.ts` guarda `{ code, addedAt }` no `localStorage` e notifica os componentes via `useSyncExternalStore`, inclusive entre abas. A página `/favorites` busca os dados dos países em `/api/countries?codes=` com TanStack Query. Por quê: [ADR 0002](./adr/0002-favoritos-no-navegador.md).

## Estrutura de pastas

```
src/
  app/                    rotas (App Router), layouts e estados globais
    countries/            lista (page, loading) e [code]/ (detalhe)
    favorites/            página de favoritos
    api/countries/        Route Handler usado pelos favoritos
    layout.tsx            <html>, fontes, metadata, cabeçalho e rodapé
    providers.tsx         QueryClientProvider + Toaster
    globals.css           Tailwind v4 e tokens de design (@theme)
    error.tsx · not-found.tsx · global-error.tsx
  features/               código organizado por funcionalidade
    countries/
      api/                cliente da REST Countries, schema zod, mapper, consultas (só servidor)
      components/         CountryExplorer, CountryCard, CountryDetails, RegionFilter...
      hooks/              useDebouncedValue
      lib/                filterCountries e (de)serialização dos filtros na URL
      __fixtures__/       países de exemplo para testes e stories
      types.ts            Country, CountrySummary
    favorites/
      store.ts            store do localStorage
      hooks/              useFavorites, useToggleFavorite, useFavoriteCountries
      components/         FavoriteButton, FavoritesView
  components/
    layout/               SiteHeader, SiteNav, SiteFooter
    ui/                   Button, Input, Select, Badge, Skeleton, EmptyState
  lib/                    env (chave da API), format (números), utils (cn)
```

### Regras da estrutura

- **Por funcionalidade, não por tipo técnico.** Tudo de países fica em `features/countries`, e tudo de favoritos em `features/favorites`. Uma feature pode importar outra (o cartão de país usa o `FavoriteButton`), mas `components/ui` nunca importa de `features`.
- **A API não vaza.** Só `features/countries/api/` conhece o formato da REST Countries. O resto do app usa `Country` e `CountrySummary`. Os arquivos dessa pasta importam `server-only`, então um import acidental num Client Component quebra o build em vez de expor a chave.
- **Arquivos em kebab-case, sem barrels (`index.ts`).** Imports são diretos, como `@/features/countries/components/country-card`.
- **Teste e story ao lado do código.** Exemplo: `filter-countries.ts` e `filter-countries.test.ts`, `country-card.tsx` e `country-card.stories.tsx`.

## Onde mexer

| Quero...                            | Arquivo                                                                                             |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| Mostrar um campo novo da API        | `RESPONSE_FIELDS` e o schema em `features/countries/api/schema.ts`, depois `mapper.ts` e `types.ts` |
| Mudar como a busca casa os países   | `features/countries/lib/filter-countries.ts` (+ teste)                                              |
| Mudar cores, fontes ou espaçamentos | tokens em `src/app/globals.css` (`@theme`) e fontes em `src/app/fonts.ts`                           |
| Criar um componente visual genérico | `src/components/ui/` + story                                                                        |
| Mudar o tempo de cache              | `REVALIDATE_SECONDS` em `features/countries/api/client.ts`                                          |

## Design

Visual de "poster de trilha": a paleta vem de uma serigrafia de montanha ao pôr do sol (papel creme, colinas em sálvia, silhueta verde-floresta e um sol mostarda), e o layout segue o estilo de sites de viagem (hero com ilustração, cartão de busca flutuando, ícones de categoria em círculos, cartões altos com foto e um painel escuro de chamada). Tem modo escuro automático (`prefers-color-scheme`).

| Token                                        | Uso                                                           |
| -------------------------------------------- | ------------------------------------------------------------- |
| `paper` / `surface` / `hero`                 | fundo da página, dos cartões e do hero                        |
| `ink` / `ink-muted`                          | texto principal e secundário                                  |
| `line` / `line-strong`                       | bordas e divisórias                                           |
| `moss`                                       | links, foco e seleção em fundos claros                        |
| `forest` / `forest-strong` / `on-forest`     | painéis escuros, rodapé, etiquetas e sobreposições            |
| `sage` / `sage-mist` / `sage-soft`           | ilustrações e círculos de ícone (nunca texto)                 |
| `sun` / `sun-strong` / `on-sun` / `sun-soft` | a ação principal de cada tela, estrelas e números de destaque |

Regras:

- **Um botão sol por tela** (`Button` primary): é a ação principal. Texto sobre o sol é sempre `on-sun` (escuro), nunca branco.
- **Texto sobre bandeiras** fica num degradê floresta (cartões de país), para manter o contraste com qualquer bandeira.
- **Raios**: `rounded-card` (20 px) em cartões, `rounded-panel` (32 px) em hero e painéis, `rounded-full` em botões, etiquetas e ícones.
- **Ilustrações** (`components/illustrations/landscape.tsx`) são SVG chapados com cores dos tokens, decorativos (`aria-hidden`).

Peças principais: `Landscape`/`Sky`/`WaveEdge` (hero), cartão de busca e `RegionFilter` com ícones (lista), `CountryCard`, `CtaPanel` (painel floresta com uma ação: "Keep exploring" no país, favoritos vazios, busca sem resultado) e `BrandMark` (sol atrás de um pico, também usado no favicon).

Os títulos usam Bricolage Grotesque e o texto usa Public Sans.

## Qualidade

- **Testes de unidade** (Vitest + jsdom, `npm test`): mapper e cliente da API (com `fetch` simulado), filtros, store de favoritos e formatação.
- **Testes de componentes** (Storybook + Vitest no Chromium, `npm run test:storybook`): cada story é renderizada e checada com axe (acessibilidade). Algumas têm interações (`play`), como buscar, filtrar e favoritar.
- **CI** (`.github/workflows/ci.yml`): formatação, lint, tipos, testes, testes das stories, build do app e build do Storybook.
