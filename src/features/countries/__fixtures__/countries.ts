import canadaApi from "../api/__fixtures__/canada.json";
import { parseCountries } from "../api/mapper";
import { toSummary, type Country } from "../types";

/** Países de exemplo para stories e testes de componentes. */
const [canada] = parseCountries([canadaApi]);

type SampleInput = Partial<Omit<Country, "flag">> &
  Pick<Country, "code" | "alpha2" | "name"> & { flag?: Partial<Country["flag"]> };

function sample(country: SampleInput): Country {
  const flagCode = country.alpha2.toLowerCase();
  return {
    ...canada,
    officialName: country.name,
    capitals: [],
    subregion: null,
    continents: [],
    languages: [],
    currencies: [],
    borders: [],
    summary: null,
    ...country,
    flag: {
      svg: `https://flags.restcountries.com/v5/svg/${flagCode}.svg`,
      png: `https://flags.restcountries.com/v5/w640/${flagCode}.png`,
      emoji: "",
      description: null,
      palette: [],
      ...country.flag,
    },
  };
}

export const brazil = sample({
  code: "BRA",
  alpha2: "BR",
  name: "Brazil",
  officialName: "Federative Republic of Brazil",
  capitals: ["Brasília"],
  region: "Americas",
  subregion: "South America",
  continents: ["South America"],
  population: 213_421_037,
  areaKm2: 8_515_767,
  languages: ["Portuguese"],
  currencies: [{ code: "BRL", name: "Brazilian real", symbol: "R$" }],
  borders: ["ARG", "BOL", "COL"],
  flag: {
    emoji: "🇧🇷",
    palette: [
      { hex: "#009b3a", proportion: 0.62 },
      { hex: "#fedf00", proportion: 0.24 },
      { hex: "#002776", proportion: 0.14 },
    ],
  },
});

export const japan = sample({
  code: "JPN",
  alpha2: "JP",
  name: "Japan",
  capitals: ["Tokyo"],
  region: "Asia",
  subregion: "Eastern Asia",
  population: 123_210_000,
  // Sem imagem: exercita o fallback com emoji.
  flag: { svg: "", png: "", emoji: "🇯🇵" },
});

export const switzerland = sample({
  code: "CHE",
  alpha2: "CH",
  name: "Switzerland",
  capitals: ["Bern"],
  region: "Europe",
  subregion: "Western Europe",
  population: 9_060_000,
  landlocked: true,
});

export { canada };

export const sampleCountries: Country[] = [brazil, canada, japan, switzerland];
export const sampleSummaries = sampleCountries.map(toSummary);
