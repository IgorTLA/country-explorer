import "server-only";
import { getRestCountriesApiKey } from "@/lib/env";
import type { Country } from "../types";
import { parseCountries } from "./mapper";
import { listResponseSchema, RESPONSE_FIELDS } from "./schema";

export const API_BASE_URL = "https://api.restcountries.com/countries/v5";

/** Maior página permitida no plano gratuito. */
export const PAGE_SIZE = 100;

/** Os dados de países quase não mudam: um dia de cache poupa a cota mensal da API. */
export const REVALIDATE_SECONDS = 60 * 60 * 24;

export const COUNTRIES_CACHE_TAG = "countries";

export class RestCountriesError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "RestCountriesError";
  }
}

type Page = { countries: Country[]; total: number };

async function fetchPage(offset: number): Promise<Page> {
  const url = new URL(API_BASE_URL);
  url.searchParams.set("limit", String(PAGE_SIZE));
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("response_fields", RESPONSE_FIELDS.join(","));

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${getRestCountriesApiKey()}`,
      Accept: "application/json",
    },
    next: { revalidate: REVALIDATE_SECONDS, tags: [COUNTRIES_CACHE_TAG] },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = typeof body?.message === "string" ? body.message : response.statusText;
    throw new RestCountriesError(`REST Countries ${response.status}: ${detail}`, response.status);
  }

  const parsed = listResponseSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new RestCountriesError("REST Countries: resposta em formato inesperado", 502);
  }

  const { objects, meta } = parsed.data.data;
  return { countries: parseCountries(objects), total: meta.total ?? objects.length };
}

/**
 * Busca todos os países (paginação de 100 em 100).
 * A primeira página informa o total; as demais são pedidas em paralelo.
 */
export async function fetchAllCountries(): Promise<Country[]> {
  const first = await fetchPage(0);
  const offsets: number[] = [];
  for (let offset = PAGE_SIZE; offset < first.total; offset += PAGE_SIZE) {
    offsets.push(offset);
  }

  const rest = await Promise.all(offsets.map(fetchPage));
  const all = [first, ...rest].flatMap((page) => page.countries);

  // Remove duplicados (a chave demo, por exemplo, ignora a paginação).
  return [...new Map(all.map((country) => [country.code, country])).values()];
}
