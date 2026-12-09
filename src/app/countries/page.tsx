import type { Metadata } from "next";
import { getAllCountries } from "@/features/countries/api/queries";
import { CountryExplorer } from "@/features/countries/components/country-explorer";
import { parseFilters } from "@/features/countries/lib/filter-countries";
import { toSummary } from "@/features/countries/types";

export const metadata: Metadata = {
  title: "Countries",
  description:
    "Search and filter every country in the world by name, capital, region and population.",
};

export default async function CountriesPage({ searchParams }: PageProps<"/countries">) {
  const [countries, params] = await Promise.all([getAllCountries(), searchParams]);

  return (
    <>
      <div className="mb-8 max-w-2xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Countries of the world
        </h1>
        <p className="mt-3 text-lg text-ink-muted">
          Find any country by name, capital or code, then open it for its flag, languages,
          currencies and neighbours.
        </p>
      </div>
      <CountryExplorer countries={countries.map(toSummary)} initialFilters={parseFilters(params)} />
    </>
  );
}
