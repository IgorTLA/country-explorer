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
    expect(country.flag.palette).toEqual([
      { hex: "#ff181b", proportion: expect.closeTo(0.634, 3) },
      { hex: "#fcfaf5", proportion: expect.closeTo(0.359, 3) },
    ]);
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
      flag: { svg: "", description: null, palette: [] },
    });
  });

  it("skips invalid items instead of failing the whole list", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const countries = parseCountries([canada, { names: {}, codes: { alpha_3: "XYZ" } }]);

    expect(countries.map((c) => c.code)).toEqual(["CAN"]);
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it("silently skips territories without an alpha-3 code", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    const countries = parseCountries([
      canada,
      { ...canada, names: { common: "Abkhazia" }, codes: { alpha_2: "", alpha_3: "" } },
      null,
    ]);

    expect(countries.map((c) => c.code)).toEqual(["CAN"]);
    expect(warn).not.toHaveBeenCalled();
  });
});
