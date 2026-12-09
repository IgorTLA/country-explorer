import { describe, expect, it } from "vitest";
import type { CountrySummary } from "../types";
import {
  DEFAULT_FILTERS,
  filterCountries,
  filtersToSearchParams,
  getRegions,
  parseFilters,
} from "./filter-countries";

function country(code: string, name: string, extra: Partial<CountrySummary> = {}): CountrySummary {
  return {
    code,
    name,
    officialName: name,
    flag: { svg: "", png: "", emoji: "", description: null, palette: [] },
    capitals: [],
    region: "Europe",
    subregion: null,
    population: 0,
    ...extra,
  };
}

const countries = [
  country("BRA", "Brazil", { region: "Americas", capitals: ["Brasília"], population: 213_000_000 }),
  country("STP", "São Tomé and Príncipe", { region: "Africa", population: 220_000 }),
  country("DEU", "Germany", {
    officialName: "Federal Republic of Germany",
    population: 83_000_000,
  }),
  country("FRA", "France", { capitals: ["Paris"], population: 68_000_000 }),
];

const names = (list: CountrySummary[]) => list.map((c) => c.name);

describe("filterCountries", () => {
  it("returns every country sorted by name by default", () => {
    expect(names(filterCountries(countries, DEFAULT_FILTERS))).toEqual([
      "Brazil",
      "France",
      "Germany",
      "São Tomé and Príncipe",
    ]);
  });

  it("matches name, official name and capital ignoring case and accents", () => {
    const search = (query: string) =>
      names(filterCountries(countries, { ...DEFAULT_FILTERS, query }));

    expect(search("sao tome")).toEqual(["São Tomé and Príncipe"]);
    expect(search("federal republic")).toEqual(["Germany"]);
    expect(search("BRASILIA")).toEqual(["Brazil"]);
    expect(search("  paris ")).toEqual(["France"]);
    expect(search("atlantis")).toEqual([]);
  });

  it("matches the exact country code", () => {
    expect(names(filterCountries(countries, { ...DEFAULT_FILTERS, query: "deu" }))).toEqual([
      "Germany",
    ]);
  });

  it("filters by region", () => {
    expect(names(filterCountries(countries, { ...DEFAULT_FILTERS, region: "Europe" }))).toEqual([
      "France",
      "Germany",
    ]);
  });

  it("sorts by population", () => {
    expect(
      names(filterCountries(countries, { ...DEFAULT_FILTERS, sort: "population-desc" }))[0],
    ).toBe("Brazil");
    expect(
      names(filterCountries(countries, { ...DEFAULT_FILTERS, sort: "population-asc" }))[0],
    ).toBe("São Tomé and Príncipe");
  });

  it("does not mutate the input list", () => {
    const copy = [...countries];
    filterCountries(countries, { ...DEFAULT_FILTERS, sort: "population-desc" });
    expect(countries).toEqual(copy);
  });
});

describe("getRegions", () => {
  it("counts countries per region", () => {
    expect(getRegions(countries)).toEqual([
      { name: "Africa", count: 1 },
      { name: "Americas", count: 1 },
      { name: "Europe", count: 2 },
    ]);
  });
});

describe("URL filters", () => {
  it("parses valid params and ignores invalid ones", () => {
    expect(parseFilters({ q: "bra", region: "Americas", sort: "population-desc" })).toEqual({
      query: "bra",
      region: "Americas",
      sort: "population-desc",
    });
    expect(parseFilters({ sort: "random", region: "" })).toEqual(DEFAULT_FILTERS);
    expect(parseFilters({ q: ["a", "b"] }).query).toBe("a");
  });

  it("serializes only non-default values", () => {
    expect(filtersToSearchParams(DEFAULT_FILTERS).toString()).toBe("");
    expect(
      filtersToSearchParams({ query: " são ", region: "Africa", sort: "name" }).toString(),
    ).toBe("q=s%C3%A3o&region=Africa");
  });
});
