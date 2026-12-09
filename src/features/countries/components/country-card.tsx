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

/**
 * Cartão alto (4:5): a bandeira preenche o quadro e nome, capital e
 * população ficam sobre um degradê floresta na parte de baixo.
 */
export function CountryCard({ country, priority }: CountryCardProps) {
  const capital = country.capitals[0];

  return (
    <article className="group relative isolate aspect-[4/5] overflow-hidden rounded-card bg-sage-mist">
      <CountryFlag
        country={country}
        priority={priority}
        fit="cover"
        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
        className="absolute inset-0 aspect-auto transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(31_58_41/0.95)_0%,rgb(31_58_41/0.85)_30%,rgb(31_58_41/0)_62%)]"
      />
      <span className="absolute top-3 left-3 rounded-full bg-forest px-2.5 py-1 text-[13px] font-medium text-on-forest">
        {country.region || "Other"}
      </span>
      <div className="absolute inset-x-4 bottom-4 text-on-forest">
        <h2 className="font-display text-xl leading-tight font-semibold">
          {/* O link cobre o cartão inteiro (::after), mantendo um único alvo de foco. */}
          <Link
            href={`/countries/${country.code}`}
            className="rounded-sm group-has-[a:focus-visible]:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {country.name}
          </Link>
        </h2>
        <dl className="mt-1.5 flex items-end justify-between gap-3 text-sm">
          <div className="min-w-0">
            <dt className="sr-only">Capital</dt>
            <dd className="truncate">{capital ?? "No capital"}</dd>
          </div>
          <div>
            <dt className="sr-only">Population</dt>
            <dd className="font-semibold text-sun tabular-nums">
              {formatCompactNumber(country.population)}
            </dd>
          </div>
        </dl>
      </div>
      <FavoriteButton country={country} className="absolute top-2.5 right-2.5 z-10" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-card ring-moss ring-inset group-has-[a:focus-visible]:ring-3"
      />
    </article>
  );
}
