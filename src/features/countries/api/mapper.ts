import type { Country } from "../types";
import { apiCountrySchema, type ApiCountry } from "./schema";

/** Cores que ocupam menos que isso da bandeira são ruído de serrilhado e são descartadas. */
const MIN_COLOR_PROPORTION = 0.02;

const emptyToNull = (value: string | null | undefined) => (value ? value : null);

/** Converte um país da REST Countries v5 para o formato da aplicação. */
export function mapCountry(api: ApiCountry): Country {
  return {
    code: api.codes.alpha_3.toUpperCase(),
    alpha2: api.codes.alpha_2.toUpperCase(),
    name: api.names.common,
    officialName: api.names.official || api.names.common,
    flag: {
      svg: api.flag.url_svg,
      png: api.flag.url_png,
      emoji: api.flag.emoji,
      description: emptyToNull(api.flag.description),
      palette: (api.flag.colors?.palette ?? [])
        .filter((color) => color.proportion >= MIN_COLOR_PROPORTION)
        .sort((a, b) => b.proportion - a.proportion)
        .map(({ hex, proportion }) => ({ hex: hex.toLowerCase(), proportion })),
    },
    capitals: (api.capitals ?? []).map((capital) => capital.name),
    region: api.region,
    subregion: emptyToNull(api.subregion),
    continents: api.continents ?? [],
    population: api.population,
    areaKm2: api.area?.kilometers ?? null,
    languages: (api.languages ?? []).map((language) => language.name),
    currencies: (api.currencies ?? []).map(({ code, name, symbol }) => ({
      code,
      name,
      symbol: emptyToNull(symbol),
    })),
    borders: api.borders ?? [],
    timezones: api.timezones ?? [],
    tlds: api.tlds ?? [],
    callingCodes: api.calling_codes ?? [],
    landlocked: api.landlocked ?? false,
    unMember: api.classification?.un_member ?? false,
    drivingSide: api.cars?.driving_side ?? null,
    coordinates: api.coordinates ?? null,
    links: {
      googleMaps: emptyToNull(api.links?.google_maps),
      openStreetMap: emptyToNull(api.links?.open_street_maps),
      wikipedia: emptyToNull(api.links?.wikipedia),
      official: emptyToNull(api.links?.official),
    },
    summary: emptyToNull(api.descriptions?.short),
    governmentType: emptyToNull(api.government_type),
  };
}

/** Territórios sem código alfa-3 (ex.: Abkhazia) não têm página própria: ficam de fora. */
function hasAlpha3Code(object: unknown): boolean {
  const codes = (object as { codes?: { alpha_3?: unknown } } | null)?.codes;
  return typeof codes?.alpha_3 === "string" && /^[a-z]{3}$/i.test(codes.alpha_3);
}

/**
 * Valida e converte uma lista vinda da API. Itens inválidos são descartados
 * (e reportados) em vez de quebrar a lista inteira.
 */
export function parseCountries(objects: unknown[]): Country[] {
  const countries: Country[] = [];
  for (const object of objects) {
    if (!hasAlpha3Code(object)) continue;
    const result = apiCountrySchema.safeParse(object);
    if (result.success) {
      countries.push(mapCountry(result.data));
    } else {
      console.warn("[restcountries] país ignorado por formato inválido", result.error.issues);
    }
  }
  return countries;
}
