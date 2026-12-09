import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import canada from "./__fixtures__/canada.json";
import { fetchAllCountries, PAGE_SIZE, RestCountriesError } from "./client";

function country(code: string, name: string) {
  return {
    ...canada,
    names: { common: name, official: name },
    codes: { alpha_2: "", alpha_3: code },
  };
}

function page(objects: unknown[], total: number) {
  return new Response(JSON.stringify({ data: { objects, meta: { total } } }), { status: 200 });
}

describe("fetchAllCountries", () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("RESTCOUNTRIES_API_KEY", "test-key");
  });

  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("requests every page using the total from the first one", async () => {
    fetchMock.mockImplementation(async (input) => {
      const offset = Number(new URL(String(input)).searchParams.get("offset"));
      return page(
        [country(`C${String(offset / PAGE_SIZE).padStart(2, "0")}`, `Country ${offset}`)],
        250,
      );
    });

    const countries = await fetchAllCountries();

    expect(fetchMock).toHaveBeenCalledTimes(3);
    const offsets = fetchMock.mock.calls.map(([input]) =>
      new URL(String(input)).searchParams.get("offset"),
    );
    expect(offsets).toEqual(["0", "100", "200"]);
    expect(countries.map((c) => c.code)).toEqual(["C00", "C01", "C02"]);
  });

  it("sends the API key as a bearer token and asks only for the fields it uses", async () => {
    fetchMock.mockResolvedValue(page([canada], 1));

    await fetchAllCountries();

    const [input, init] = fetchMock.mock.calls[0];
    expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer test-key");
    expect(new URL(String(input)).searchParams.get("response_fields")).toContain("codes.alpha_3");
  });

  it("removes duplicated countries", async () => {
    fetchMock.mockResolvedValue(page([canada, canada], 1));

    await expect(fetchAllCountries()).resolves.toHaveLength(1);
  });

  it("throws a RestCountriesError with the API message on failure", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ message: "Too many requests" }), { status: 429 }),
    );

    const error = await fetchAllCountries().catch((e: unknown) => e);

    expect(error).toBeInstanceOf(RestCountriesError);
    expect(error).toMatchObject({
      status: 429,
      message: expect.stringContaining("Too many requests"),
    });
  });

  it("throws when the response has an unexpected shape", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ oops: true }), { status: 200 }));

    await expect(fetchAllCountries()).rejects.toMatchObject({ status: 502 });
  });
});
