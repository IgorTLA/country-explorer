import type { CountrySummary } from "../types";

export const SORT_ORDERS = ["name", "population-desc", "population-asc"] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

export const SORT_LABELS: Record<SortOrder, string> = {
  name: "Name (A–Z)",
  "population-desc": "Population (largest first)",
  "population-asc": "Population (smallest first)",
};

export type CountryFilters = {
  query: string;
  /** `null` = todas as regiões. */
  region: string | null;
  sort: SortOrder;
};

export const DEFAULT_FILTERS: CountryFilters = { query: "", region: null, sort: "name" };

/** Minúsculas e sem acentos: "São Tomé" casa com "sao tome". */
export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function matches(country: CountrySummary, query: string): boolean {
  if (!query) return true;
  if (country.code.toLowerCase() === query) return true;
  return [country.name, country.officialName, ...country.capitals].some((text) =>
    normalizeText(text).includes(query),
  );
}

export function filterCountries(
  countries: readonly CountrySummary[],
  { query, region, sort }: CountryFilters,
): CountrySummary[] {
  const normalizedQuery = normalizeText(query);
  const result = countries.filter(
    (country) =>
      (region === null || country.region === region) && matches(country, normalizedQuery),
  );

  switch (sort) {
    case "population-desc":
      return result.sort((a, b) => b.population - a.population);
    case "population-asc":
      return result.sort((a, b) => a.population - b.population);
    default:
      return result.sort((a, b) => a.name.localeCompare(b.name, "en"));
  }
}

/** Regiões presentes na lista, com a quantidade de países de cada uma. */
export function getRegions(
  countries: readonly CountrySummary[],
): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const { region } of countries) {
    if (region) counts.set(region, (counts.get(region) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
}

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Lê os filtros da URL (?q=&region=&sort=), ignorando valores inválidos. */
export function parseFilters(params: SearchParams): CountryFilters {
  const query = (first(params.q) ?? "").slice(0, 100);
  const region = first(params.region)?.trim() || null;
  const sortParam = first(params.sort);
  const sort = SORT_ORDERS.find((order) => order === sortParam) ?? DEFAULT_FILTERS.sort;
  return { query, region, sort };
}

/** Converte os filtros em query string, omitindo os valores padrão. */
export function filtersToSearchParams({ query, region, sort }: CountryFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (region) params.set("region", region);
  if (sort !== DEFAULT_FILTERS.sort) params.set("sort", sort);
  return params;
}
