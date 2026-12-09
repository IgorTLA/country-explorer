"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { CountrySummary } from "@/features/countries/types";

async function fetchCountriesByCodes(
  codes: string[],
  signal: AbortSignal,
): Promise<CountrySummary[]> {
  const response = await fetch(`/api/countries?codes=${codes.map(encodeURIComponent).join(",")}`, {
    signal,
  });
  if (!response.ok) throw new Error(`Could not load favorites (HTTP ${response.status})`);
  const body: { countries: CountrySummary[] } = await response.json();
  return body.countries;
}

/**
 * Dados dos países favoritos, buscados no Route Handler próprio.
 * A chave é o conjunto ordenado de códigos, então adicionar e remover
 * favoritos reaproveita o cache e não pisca a tela (keepPreviousData).
 */
export function useFavoriteCountries(codes: string[]) {
  const sortedCodes = [...codes].sort();

  return useQuery({
    queryKey: ["countries", "by-codes", sortedCodes],
    queryFn: ({ signal }) => fetchCountriesByCodes(sortedCodes, signal),
    enabled: sortedCodes.length > 0,
    placeholderData: keepPreviousData,
  });
}
