"use client";

import { Search, SearchX } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { pluralize } from "@/lib/format";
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
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="country-search" className="sr-only">
            Search countries
          </label>
          <Input
            id="country-search"
            type="search"
            icon={<Search className="size-5" />}
            placeholder="Search by country, capital or code"
            autoComplete="off"
            spellCheck={false}
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
          />
        </div>
        <div>
          <label htmlFor="country-sort" className="sr-only">
            Sort countries
          </label>
          <Select
            id="country-sort"
            value={filters.sort}
            onChange={(event) => update({ sort: event.target.value as SortOrder })}
          >
            {SORT_ORDERS.map((order) => (
              <option key={order} value={order}>
                {SORT_LABELS[order]}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <RegionFilter
        regions={regions}
        total={countries.length}
        value={filters.region}
        onChange={(region) => update({ region })}
      />

      <p role="status" className="text-sm text-ink-muted">
        {isFiltered
          ? `${visible.length} of ${pluralize(countries.length, "country", "countries")}`
          : pluralize(countries.length, "country", "countries")}
      </p>

      {visible.length > 0 ? (
        <CountryGrid countries={visible} />
      ) : (
        <EmptyState
          icon={<SearchX />}
          title="No countries match your search"
          description="Check the spelling, or search by capital or three-letter code instead."
          action={
            <Button
              variant="secondary"
              onClick={() => setFilters({ ...DEFAULT_FILTERS, sort: filters.sort })}
            >
              Clear search and filters
            </Button>
          }
        />
      )}
    </div>
  );
}
