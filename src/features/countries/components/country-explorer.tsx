"use client";

import { ArrowUpDown, Search } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { CtaPanel } from "@/components/ui/cta-panel";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { pluralize } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useDebouncedValue } from "../hooks/use-debounced-value";
import {
  DEFAULT_FILTERS,
  filterCountries,
  filtersToSearchParams,
  getRegions,
  SORT_LABELS,
  SORT_ORDERS,
  type CountryFilters,
  type SortOrder,
} from "../lib/filter-countries";
import type { CountrySummary } from "../types";
import { CountryGrid } from "./country-grid";
import { RegionFilter } from "./region-filter";

const fieldControl =
  "h-7 rounded-none border-0 bg-transparent p-0 text-[15px] hover:border-0 focus-visible:ring-0";

/** Campo do cartão de busca: ícone num círculo, rótulo visível e o controle. */
function SearchField({
  htmlFor,
  label,
  icon,
  className,
  children,
}: {
  htmlFor: string;
  label: string;
  icon: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex h-16 items-center gap-3 rounded-2xl border border-line bg-paper px-3.5 transition-colors focus-within:border-moss focus-within:ring-2 focus-within:ring-moss/25 hover:border-line-strong",
        className,
      )}
    >
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full bg-sage-soft text-moss [&_svg]:size-[18px]"
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <label htmlFor={htmlFor} className="block text-xs font-medium text-ink-muted">
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

type CountryExplorerProps = {
  countries: CountrySummary[];
  initialFilters?: CountryFilters;
};

/**
 * Busca, filtro e ordenação sobre a lista já carregada no servidor:
 * nenhuma chamada à API por tecla digitada. Os filtros ficam na URL
 * (atualizada com debounce de 300 ms) para links compartilháveis.
 */
export function CountryExplorer({
  countries,
  initialFilters = DEFAULT_FILTERS,
}: CountryExplorerProps) {
  const [filters, setFilters] = useState(initialFilters);
  const deferredFilters = useDeferredValue(filters);
  const urlFilters = useDebouncedValue(filters, 300);

  const regions = useMemo(() => getRegions(countries), [countries]);
  const visible = useMemo(
    () => filterCountries(countries, deferredFilters),
    [countries, deferredFilters],
  );

  useEffect(() => {
    const search = filtersToSearchParams(urlFilters).toString();
    const url = search ? `?${search}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [urlFilters]);

  const update = (patch: Partial<CountryFilters>) =>
    setFilters((current) => ({ ...current, ...patch }));
  const isFiltered = filters.query.trim() !== "" || filters.region !== null;

  return (
    <div>
      {/* Cartão de busca flutuando sobre a borda do hero. */}
      <div className="relative mx-auto -mt-10 flex max-w-4xl flex-wrap gap-3 rounded-panel bg-surface p-3.5 shadow-float sm:-mt-14">
        <SearchField
          htmlFor="country-search"
          label="Search countries"
          icon={<Search />}
          className="flex-[3_1_18rem]"
        >
          <Input
            id="country-search"
            type="search"
            placeholder="Search by country, capital or code"
            autoComplete="off"
            spellCheck={false}
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
            className={fieldControl}
          />
        </SearchField>
        <SearchField
          htmlFor="country-sort"
          label="Sort by"
          icon={<ArrowUpDown />}
          className="flex-[1_1_13rem]"
        >
          <Select
            id="country-sort"
            value={filters.sort}
            onChange={(event) => update({ sort: event.target.value as SortOrder })}
            className={cn(fieldControl, "pr-7")}
          >
            {SORT_ORDERS.map((order) => (
              <option key={order} value={order}>
                {SORT_LABELS[order]}
              </option>
            ))}
          </Select>
        </SearchField>
      </div>

      <div className="mt-10 space-y-10">
        <RegionFilter
          regions={regions}
          total={countries.length}
          value={filters.region}
          onChange={(region) => update({ region })}
        />

        <p role="status" className="text-center text-sm text-ink-muted sm:text-left">
          {isFiltered
            ? `${visible.length} of ${pluralize(countries.length, "country", "countries")}`
            : pluralize(countries.length, "country", "countries")}
        </p>

        {visible.length > 0 ? (
          <CountryGrid countries={visible} />
        ) : (
          <CtaPanel
            headingLevel="h2"
            title="No countries match your search"
            description="Check the spelling, or search by capital or three-letter code instead."
            action={
              <Button onClick={() => setFilters({ ...DEFAULT_FILTERS, sort: filters.sort })}>
                Clear search and filters
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
