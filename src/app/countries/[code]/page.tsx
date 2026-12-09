import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCountries,
  getCountriesByCodes,
  getCountryByCode,
} from "@/features/countries/api/queries";
import { CountryDetails } from "@/features/countries/components/country-details";
import { toSummary } from "@/features/countries/types";

export async function generateMetadata({
  params,
}: PageProps<"/countries/[code]">): Promise<Metadata> {
  const { code } = await params;
  const country = await getCountryByCode(code);
  if (!country) return { title: "Country not found" };

  return {
    title: country.name,
    description:
      country.summary ?? `Facts about ${country.name}: capital, population, languages and more.`,
    openGraph: {
      images: country.flag.png ? [{ url: country.flag.png, alt: `Flag of ${country.name}` }] : [],
    },
  };
}

export default async function CountryPage({ params }: PageProps<"/countries/[code]">) {
  const { code } = await params;
  const country = await getCountryByCode(code);
  if (!country) notFound();

  const [bordering, all] = await Promise.all([
    getCountriesByCodes(country.borders),
    getAllCountries(),
  ]);
  const neighbours = bordering.map(toSummary).sort((a, b) => a.name.localeCompare(b.name, "en"));
  const regionPeers = all.filter(
    (other) => other.region === country.region && other.code !== country.code,
  ).length;

  return (
    <>
      <Link
        href="/countries"
        className="mb-6 inline-flex items-center gap-2 rounded-md text-sm font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All countries
      </Link>
      <CountryDetails country={country} neighbours={neighbours} regionPeers={regionPeers} />
    </>
  );
}
