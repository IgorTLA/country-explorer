import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { FavoriteButton } from "@/features/favorites/components/favorite-button";
import { formatArea, formatList, formatNumber } from "@/lib/format";
import type { Country, CountrySummary } from "../types";
import { CountryFlag } from "./country-flag";
import { FlagPalette } from "./flag-palette";

type CountryDetailsProps = {
  country: Country;
  neighbours: CountrySummary[];
};

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-contour py-3">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-0.5 text-base">{children}</dd>
    </div>
  );
}

export function CountryDetails({ country, neighbours }: CountryDetailsProps) {
  const location = [country.subregion ?? country.region, ...country.continents]
    .filter((value, index, list) => value && list.indexOf(value) === index)
    .join(", ");

  const externalLinks = [
    { href: country.links.wikipedia, label: "Wikipedia" },
    { href: country.links.official, label: "Official website" },
    { href: country.links.openStreetMap, label: "OpenStreetMap" },
    { href: country.links.googleMaps, label: "Google Maps" },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href));

  return (
    <article className="space-y-12">
      <header className="grid items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <CountryFlag
          country={country}
          priority
          sizes="(min-width: 768px) 45vw, 100vw"
          className="rounded-lg border border-contour"
        />
        <div className="space-y-5">
          <div>
            <p className="text-ink-muted">{location}</p>
            <h1 className="mt-1 font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-6xl">
              {country.name}
            </h1>
            {country.officialName !== country.name ? (
              <p className="mt-3 text-lg text-ink-muted">{country.officialName}</p>
            ) : null}
          </div>
          <FlagPalette palette={country.flag.palette} countryName={country.name} />
          <FavoriteButton country={country} appearance="full" />
        </div>
      </header>

      {country.summary ? (
        <p className="max-w-[65ch] text-lg leading-relaxed">{country.summary}</p>
      ) : null}

      <section aria-labelledby="facts-heading">
        <h2 id="facts-heading" className="font-display text-2xl font-semibold">
          Facts
        </h2>
        <dl className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          <Fact label={country.capitals.length > 1 ? "Capitals" : "Capital"}>
            {formatList(country.capitals)}
          </Fact>
          <Fact label="Population">
            <span className="tabular-nums">{formatNumber(country.population)}</span>
          </Fact>
          <Fact label="Area">
            <span className="tabular-nums">{formatArea(country.areaKm2)}</span>
          </Fact>
          <Fact label="Languages">{formatList(country.languages)}</Fact>
          <Fact label="Currencies">
            {formatList(
              country.currencies.map(
                (c) => `${c.name} (${c.code}${c.symbol ? `, ${c.symbol}` : ""})`,
              ),
            )}
          </Fact>
          <Fact label="Government">{country.governmentType ?? "—"}</Fact>
          <Fact label="Time zones">{formatList(country.timezones)}</Fact>
          <Fact label="Calling code">
            {formatList(country.callingCodes.map((code) => `+${code}`))}
          </Fact>
          <Fact label="Internet domain">{formatList(country.tlds)}</Fact>
          <Fact label="Drives on the">{country.drivingSide ?? "—"}</Fact>
          <Fact label="Coastline">{country.landlocked ? "Landlocked" : "Has a coastline"}</Fact>
          <Fact label="UN member">{country.unMember ? "Yes" : "No"}</Fact>
        </dl>
      </section>

      <section aria-labelledby="neighbours-heading">
        <h2 id="neighbours-heading" className="font-display text-2xl font-semibold">
          Neighbouring countries
        </h2>
        {neighbours.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {neighbours.map((neighbour) => (
              <li key={neighbour.code}>
                <Link
                  href={`/countries/${neighbour.code}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-contour bg-surface px-4 text-sm font-medium transition-colors hover:border-sea hover:text-sea"
                >
                  <span aria-hidden>{neighbour.flag.emoji}</span>
                  {neighbour.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-ink-muted">
            {country.name} shares no land border with another country.
          </p>
        )}
      </section>

      {externalLinks.length > 0 ? (
        <section aria-labelledby="links-heading">
          <h2 id="links-heading" className="font-display text-2xl font-semibold">
            Learn more
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {externalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sea underline decoration-sea/30 underline-offset-4 hover:decoration-sea"
                >
                  {link.label}
                  <ExternalLink aria-hidden className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
