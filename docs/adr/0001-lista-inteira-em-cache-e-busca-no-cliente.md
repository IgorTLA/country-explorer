# Lista inteira de países em cache no servidor, busca no cliente

A REST Countries v5 exige chave e o plano gratuito permite 1.000 requisições por mês, 20 a cada 10 segundos, e é desativado se mais de 15% das chamadas do mês derem erro 4xx. Por isso o servidor busca a lista completa (cerca de 250 países, em páginas de 100) e a guarda no cache do Next por 24 horas. A busca, o filtro e a ordenação rodam no navegador sobre essa lista, e as páginas de país e o endpoint `/api/countries` também leem dela. Na prática, o app faz em torno de 3 chamadas à API por dia, independentemente do número de visitantes.

## Considered Options

- **Buscar na API a cada termo digitado** (como na versão anterior, com a v3.1): gasta cota por tecla e cada busca sem resultado volta 404, o que conta para o limite de 15% de erros.
- **Chamar a API no navegador**: exporia a chave da API.
- **Uma chamada à API por página de país**: 250 páginas consumiriam a cota rapidamente; os dados de detalhe já vêm na lista.

## Consequences

- Dados novos da API levam até 24 horas para aparecer.
- Os campos pedidos (`RESPONSE_FIELDS` em `src/features/countries/api/schema.ts`) precisam caber no cache do `fetch` do Next (2 MB por resposta). Pedir campos grandes, como `names.translations`, quebraria o cache.
- O formato da API é convertido para o modelo `Country` em um único lugar (o mapper), validado com zod de forma tolerante. Assim, uma mudança na API afeta só a camada `api/`, e um país malformado é descartado em vez de derrubar a lista.
