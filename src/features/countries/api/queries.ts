import "server-only";
import { cache } from "react";
import type { Country } from "../types";
import { fetchAllCountries } from "./client";

/**
 * Todos os países, em ordem alfabética.
 * `cache` evita chamadas repetidas na mesma renderização; o cache do `fetch`
 * (24 h) evita chamadas repetidas entre requisições.
 */
export const getAllCountries = cache(async (): Promise<Country[]> => {
  const countries = await fetchAllCountries();
  return countries.sort((a, b) => a.name.localeCompare(b.name, "en"));
});

export async function getCountryByCode(code: string): Promise<Country | null> {
  const normalized = code.trim().toUpperCase();
  const countries = await getAllCountries();
  return countries.find((country) => country.code === normalized) ?? null;
}

/** Países na ordem dos códigos pedidos; códigos desconhecidos são ignorados. */
export async function getCountriesByCodes(codes: string[]): Promise<Country[]> {
  const countries = await getAllCountries();
  const byCode = new Map(countries.map((country) => [country.code, country]));
  return codes
    .map((code) => byCode.get(code.trim().toUpperCase()))
    .filter((country): country is Country => country !== undefined);
}
