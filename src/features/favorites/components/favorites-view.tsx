"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { Button, buttonClasses } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { CountryGrid } from "@/features/countries/components/country-grid";
import { pluralize } from "@/lib/format";
import { useFavoriteCountries } from "../hooks/use-favorite-countries";
import { useFavorites } from "../hooks/use-favorites";

const noopSubscribe = () => () => {};

/** `false` no servidor e na hidratação, `true` no cliente: evita mostrar "vazio" antes de ler o storage. */
function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function FavoritesView() {
  const isClient = useIsClient();
  const favorites = useFavorites();
  const codes = useMemo(() => favorites.map((favorite) => favorite.code), [favorites]);
  const { data, isPending, isError, refetch } = useFavoriteCountries(codes);

  // Mais recentes primeiro; países removidos dos favoritos somem na hora, sem esperar a rede.
  const countries = useMemo(() => {
    const byCode = new Map((data ?? []).map((country) => [country.code, country]));
    return [...favorites]
      .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
      .flatMap((favorite) => byCode.get(favorite.code) ?? []);
  }, [data, favorites]);

  if (!isClient || (codes.length > 0 && isPending)) {
    return (
      <div aria-busy className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="aspect-[4/5] rounded-card" />
        ))}
        <span className="sr-only">Loading favorites…</span>
      </div>
    );
  }

  if (codes.length === 0) {
    return (
      <CtaPanel
        role="status"
        title="No favorites yet"
        description="Tap the star on any country to keep it here for later."
        action={
          <Link href="/countries" className={buttonClasses()}>
            Browse countries
          </Link>
        }
      />
    );
  }

  if (isError) {
    return (
      <EmptyState
        role="alert"
        title="Your favorites didn't load"
        description="The country data couldn't be reached. Check your connection and try again."
        action={
          <Button variant="secondary" onClick={() => refetch()}>
            <RotateCcw aria-hidden className="size-4" />
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <p role="status" className="text-sm text-ink-muted">
        {pluralize(countries.length, "saved country", "saved countries")}, newest first
      </p>
      <CountryGrid countries={countries} />
    </div>
  );
}
