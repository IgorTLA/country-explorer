import { describe, expect, it } from "vitest";
import { formatArea, formatCompactNumber, formatList, formatNumber, pluralize } from "./format";

describe("formatCompactNumber", () => {
  it.each([
    [0, "0"],
    [950, "950"],
    [1_500, "1.5K"],
    [999_950, "1M"],
    [41_798_407, "41.8M"],
    [1_425_671_352, "1.4B"],
  ])("formats %d as %s", (value, expected) => {
    expect(formatCompactNumber(value)).toBe(expected);
  });
});

describe("formatNumber", () => {
  it("adds thousands separators", () => {
    expect(formatNumber(41_798_407)).toBe("41,798,407");
  });
});

describe("formatArea", () => {
  it("formats square kilometres", () => {
    expect(formatArea(9_984_670)).toBe("9,984,670 km²");
  });

  it("shows a dash when the area is unknown", () => {
    expect(formatArea(null)).toBe("—");
  });
});

describe("formatList", () => {
  it("joins items or shows a dash", () => {
    expect(formatList(["English", "French"])).toBe("English, French");
    expect(formatList([])).toBe("—");
  });
});

describe("pluralize", () => {
  it("picks the singular or plural form", () => {
    expect(pluralize(1, "country", "countries")).toBe("1 country");
    expect(pluralize(0, "country", "countries")).toBe("0 countries");
    expect(pluralize(1250, "country", "countries")).toBe("1,250 countries");
  });
});
