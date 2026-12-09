import type { CountrySummary } from "../types";
import { CountryCard } from "./country-card";

const PRIORITY_CARDS = 4;

export function CountryGrid({ countries }: { countries: readonly CountrySummary[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {countries.map((country, index) => (
        <li key={country.code}>
          <CountryCard country={country} priority={index < PRIORITY_CARDS} />
        </li>
      ))}
    </ul>
  );
}
