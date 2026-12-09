# Country Explorer

Explorador dos países do mundo: lista, busca, página de cada país e uma coleção pessoal de favoritos.

## Language

### Países

**Country**:
Um país ou território listado pela REST Countries, identificado pelo seu **Country code**.
_Avoid_: nação, estado, item

**Country code**:
O código ISO 3166-1 alfa-3 de um **Country** (por exemplo, `BRA`), usado como identificador e no endereço da página.
_Avoid_: id, cca3, sigla

**Country summary**:
A parte de um **Country** necessária para mostrá-lo em uma lista: nome, bandeira, capital, região e população.
_Avoid_: preview, card data

**Region**:
O agrupamento continental de um **Country** (Africa, Americas, Antarctic, Asia, Europe, Oceania) usado para filtrar a lista.
_Avoid_: continente, área

**Subregion**:
A divisão de uma **Region** (por exemplo, South America) à qual um **Country** pertence.

**Neighbour**:
Um **Country** que compartilha fronteira terrestre com outro.
_Avoid_: border, vizinho de fronteira

**Flag palette**:
As cores da bandeira de um **Country**, cada uma com a fração da bandeira que ocupa.
_Avoid_: cores do país

### Exploração

**Filters**:
A combinação de termo de busca, **Region** e ordenação aplicada à lista de **Country summaries**.
_Avoid_: query, critérios

### Favoritos

**Favorite**:
Um **Country** que a pessoa marcou para rever depois, guardado com o momento em que foi marcado. Pertence ao navegador, não a uma conta.
_Avoid_: bookmark, salvo, wishlist
