import {
  Anchor,
  BadgeCheck,
  Building2,
  Car,
  Clock,
  Coins,
  ExternalLink,
  Globe,
  Languages,
  MapPin,
  Phone,
  Ruler,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClasses } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { FavoriteButton } from "@/features/favorites/components/favorite-button";
import { formatArea, formatList, formatNumber } from "@/lib/format";
import type { Country, CountrySummary } from "../types";
import { CountryFlag } from "./country-flag";
import { FlagPalette } from "./flag-palette";

type CountryDetailsProps = {
  country: Country;
  neighbours: CountrySummary[];
  /** Quantos outros países dividem a região (para o painel "Keep exploring"). */
  regionPeers?: number;
};

function Fact({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-18 rounded-card border border-line bg-surface py-4 pr-5 pl-[4.25rem]">
      <dt className="text-[13px] text-ink-muted">
        <span className="absolute top-4 left-5 grid size-10 place-items-center rounded-full bg-sage-soft text-moss">
          <Icon aria-hidden className="size-5" strokeWidth={1.8} />
        </span>
        {label}
      </dt>
      <dd className="mt-0.5 font-medium break-words">{children}</dd>
    </div>
  );
}

export function CountryDetails({ country, neighbours, regionPeers = 0 }: CountryDetailsProps) {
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
      <header className="grid items-center gap-8 rounded-panel bg-hero p-6 sm:p-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <CountryFlag
          country={country}
          priority
          sizes="(min-width: 768px) 45vw, 100vw"
          className="rounded-card shadow-float"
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
        <h2 id="facts-heading" className="font-display text-[26px] font-semibold">
          Facts
        </h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Fact label={country.capitals.length > 1 ? "Capitals" : "Capital"} icon={MapPin}>
            {formatList(country.capitals)}
          </Fact>
          <Fact label="Population" icon={Users}>
            <span className="tabular-nums">{formatNumber(country.population)}</span>
          </Fact>
          <Fact label="Area" icon={Ruler}>
            <span className="tabular-nums">{formatArea(country.areaKm2)}</span>
          </Fact>
          <Fact label="Languages" icon={Languages}>
            {formatList(country.languages)}
          </Fact>
          <Fact label="Currencies" icon={Coins}>
            {formatList(
              country.currencies.map(
                (c) => `${c.name} (${c.code}${c.symbol ? `, ${c.symbol}` : ""})`,
              ),
            )}
          </Fact>
          <Fact label="Government" icon={Building2}>
            {country.governmentType ?? "—"}
          </Fact>
          <Fact label="Time zones" icon={Clock}>
            {formatList(country.timezones)}
          </Fact>
          <Fact label="Calling code" icon={Phone}>
            {formatList(country.callingCodes.map((code) => `+${code}`))}
          </Fact>
          <Fact label="Internet domain" icon={Globe}>
            {formatList(country.tlds)}
          </Fact>
          <Fact label="Drives on the" icon={Car}>
            {country.drivingSide ?? "—"}
          </Fact>
          <Fact label="Coastline" icon={Anchor}>
            {country.landlocked ? "Landlocked" : "Has a coastline"}
          </Fact>
          <Fact label="UN member" icon={BadgeCheck}>
            {country.unMember ? "Yes" : "No"}
          </Fact>
        </dl>
      </section>

      <section aria-labelledby="neighbours-heading">
        <h2 id="neighbours-heading" className="font-display text-[26px] font-semibold">
          Neighbouring countries
        </h2>
        {neighbours.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {neighbours.map((neighbour) => (
              <li key={neighbour.code}>
                <Link
                  href={`/countries/${neighbour.code}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium transition-colors hover:border-moss hover:text-moss"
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
          <h2 id="links-heading" className="font-display text-[26px] font-semibold">
            Learn more
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {externalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-moss underline decoration-moss/30 underline-offset-4 hover:decoration-moss"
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

      {country.region ? (
        <CtaPanel
          title={`Keep exploring ${country.region === "Americas" ? "the Americas" : country.region}`}
          description={
            regionPeers > 0
              ? `${regionPeers} more ${regionPeers === 1 ? "country shares" : "countries share"} this region with ${country.name}.`
              : undefined
          }
          action={
            <Link
              href={`/countries?region=${encodeURIComponent(country.region)}`}
              className={buttonClasses()}
            >
              Browse {country.region === "Americas" ? "the Americas" : country.region}
            </Link>
          }
        />
      ) : null}
    </article>
  );
}
