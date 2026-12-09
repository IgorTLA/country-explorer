import Link from "next/link";
import { FavoriteButton } from "@/features/favorites/components/favorite-button";
import { formatCompactNumber } from "@/lib/format";
import type { CountrySummary } from "../types";
import { CountryFlag } from "./country-flag";

type CountryCardProps = {
  country: CountrySummary;
  /** Carrega a bandeira com prioridade (primeiros cartões visíveis). */
  priority?: boolean;
};

export function CountryCard({ country, priority }: CountryCardProps) {
  const capital = country.capitals[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-contour bg-surface transition-colors hover:border-contour-strong">
      <CountryFlag
        country={country}
        priority={priority}
        sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
        className="border-b border-contour"
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="pr-10 font-display text-lg leading-tight font-semibold">
          {/* O link cobre o cartão inteiro (::after), mantendo um único alvo de foco. */}
          <Link
            href={`/countries/${country.code}`}
            className="rounded-sm group-has-[a:focus-visible]:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {country.name}
          </Link>
        </h2>
        <dl className="mt-auto grid grid-cols-2 gap-x-3 text-sm">
          <div>
            <dt className="text-ink-muted">Capital</dt>
            <dd className="truncate">{capital ?? "None"}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Population</dt>
            <dd className="tabular-nums">{formatCompactNumber(country.population)}</dd>
          </div>
        </dl>
      </div>
      <FavoriteButton
        country={country}
        className="absolute top-3 right-3 z-10 shadow-sm backdrop-blur"
      />
    </article>
  );
}
