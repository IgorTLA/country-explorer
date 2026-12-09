import type { Metadata } from "next";
import { Landscape, Sky, WaveEdge } from "@/components/illustrations/landscape";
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
      <section className="relative isolate overflow-hidden rounded-panel bg-hero">
        <Sky className="absolute top-0 right-0 -z-10 hidden w-[55%] max-w-2xl sm:block" />
        <div className="max-w-xl px-6 pt-12 sm:px-12 sm:pt-16">
          <h1 className="font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">
            Discover every country. Find your next one.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
            Flags, capitals, languages and neighbours of {countries.length} countries and
            territories, in one place.
          </p>
        </div>
        <Landscape className="relative mt-6 h-36 w-full sm:h-48 lg:h-56" />
        <WaveEdge className="absolute inset-x-0 -bottom-px" />
      </section>
      <CountryExplorer countries={countries.map(toSummary)} initialFilters={parseFilters(params)} />
    </>
  );
}
