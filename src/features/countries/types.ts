/** País no formato usado pela aplicação (independente do formato da API). */
export type Country = {
  /** Código ISO 3166-1 alfa-3, usado como identificador e na URL. */
  code: string;
  alpha2: string;
  name: string;
  officialName: string;
  flag: {
    svg: string;
    png: string;
    emoji: string;
    /** Descrição textual da bandeira, usada como texto alternativo. */
    description: string | null;
    /** Cores da bandeira, da mais presente para a menos presente. */
    palette: FlagColor[];
  };
  capitals: string[];
  region: string;
  subregion: string | null;
  continents: string[];
  population: number;
  areaKm2: number | null;
  languages: string[];
  currencies: Currency[];
  /** Códigos alfa-3 dos países vizinhos. */
  borders: string[];
  timezones: string[];
  tlds: string[];
  callingCodes: string[];
  landlocked: boolean;
  unMember: boolean;
  drivingSide: "left" | "right" | null;
  coordinates: { lat: number; lng: number } | null;
  links: {
    googleMaps: string | null;
    openStreetMap: string | null;
    wikipedia: string | null;
    official: string | null;
  };
  summary: string | null;
  governmentType: string | null;
};

export type FlagColor = {
  hex: string;
  /** Fração da bandeira ocupada pela cor, de 0 a 1. */
  proportion: number;
};

export type Currency = {
  code: string;
  name: string;
  symbol: string | null;
};

/** Versão enxuta de um país, enviada ao cliente em listas. */
export type CountrySummary = Pick<
  Country,
  "code" | "name" | "officialName" | "flag" | "capitals" | "region" | "subregion" | "population"
>;

export function toSummary(country: Country): CountrySummary {
  const { code, name, officialName, flag, capitals, region, subregion, population } = country;
  return { code, name, officialName, flag, capitals, region, subregion, population };
}
