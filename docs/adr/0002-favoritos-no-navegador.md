# Favoritos ficam no navegador, só com o código e a data

Não há contas nem backend próprio. Um **Favorite** é guardado no `localStorage`, na mesma chave `favorites` da versão anterior, contendo apenas o **Country code** e a data em que foi marcado. Os dados do país são buscados em `/api/countries?codes=` (servido pela lista em cache), via TanStack Query. A store é lida com `useSyncExternalStore`, o que também sincroniza favoritos entre abas.

## Considered Options

- **Guardar o país inteiro no favorito** (como na versão anterior): deixava nome e bandeira desatualizados e acoplava o storage ao formato da API.
- **Context + useReducer**: re-renderizava toda a árvore a cada mudança e exigia efeitos para ler e gravar o storage.
- **Rota de API gravando favoritos em arquivo** (`src/api/favorites`, removida): nunca chegou a ser roteada e não funcionaria em hospedagem serverless.

## Consequences

- Favoritos não acompanham a pessoa entre navegadores ou dispositivos.
- Ao ler o storage, os dois formatos são aceitos (`{ code }` e o legado `{ cca3 }`), e entradas inválidas são ignoradas. Não remover isso enquanto houver usuários da versão antiga.
- TanStack Query é usado só aqui, porque é o único dado buscado no cliente. Todo o resto vem de Server Components.
