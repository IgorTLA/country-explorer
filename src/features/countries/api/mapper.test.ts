import { describe, expect, it, vi } from "vitest";
import canada from "./__fixtures__/canada.json";
import { parseCountries } from "./mapper";

describe("parseCountries", () => {
  it("maps a v5 country to the app model", () => {
    const [country] = parseCountries([canada]);

    expect(country).toMatchObject({
      code: "CAN",
      alpha2: "CA",
      name: "Canada",
      capitals: ["Ottawa"],
      region: "Americas",
      subregion: "North America",
      population: 41798407,
      areaKm2: 9984670,
      languages: ["English", "French"],
      currencies: [{ code: "CAD", name: "Canadian dollar", symbol: "$" }],
      borders: ["USA"],
      unMember: true,
      drivingSide: "right",
    });
    expect(country.flag.svg).toMatch(/\.svg$/);
    expect(country.flag.description).toContain("maple leaf");
  });

  it("fills defaults when optional fields are missing", () => {
    const [country] = parseCountries([
      { names: { common: "Bouvet Island" }, codes: { alpha_3: "bvt" } },
    ]);

    expect(country).toMatchObject({
      code: "BVT",
      name: "Bouvet Island",
      officialName: "Bouvet Island",
      capitals: [],
      subregion: null,
      areaKm2: null,
      languages: [],
      borders: [],
      flag: { svg: "", description: null },
    });
  });

  it("skips invalid items instead of failing the whole list", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const countries = parseCountries([canada, { names: {} }, null]);

    expect(countries.map((c) => c.code)).toEqual(["CAN"]);
    expect(warn).toHaveBeenCalledTimes(2);
  });
});
