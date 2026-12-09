const LOCALE = "en";

const compactFormatter = new Intl.NumberFormat(LOCALE, {
  notation: "compact",
  maximumFractionDigits: 1,
});
const numberFormatter = new Intl.NumberFormat(LOCALE);

/** 41_798_407 → "41.8M"; 999_950 → "1M". */
export function formatCompactNumber(value: number): string {
  return compactFormatter.format(value);
}

/** 41_798_407 → "41,798,407". */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/** Área em km² ou "—" quando desconhecida. */
export function formatArea(km2: number | null): string {
  return km2 === null ? "—" : `${numberFormatter.format(km2)} km²`;
}

/** Junta uma lista para exibição ou devolve "—" quando vazia. */
export function formatList(items: string[]): string {
  return items.length > 0 ? items.join(", ") : "—";
}

/** pluralize(1, "country", "countries") → "1 country". */
export function pluralize(count: number, singular: string, plural: string): string {
  return `${formatNumber(count)} ${count === 1 ? singular : plural}`;
}
