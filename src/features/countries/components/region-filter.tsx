"use client";

import { cn } from "@/lib/utils";

type RegionFilterProps = {
  regions: { name: string; count: number }[];
  total: number;
  value: string | null;
  onChange: (region: string | null) => void;
};

/** Filtro por região como botões alternáveis, com a contagem de cada uma. */
export function RegionFilter({ regions, total, value, onChange }: RegionFilterProps) {
  const options = [
    { name: null, label: "All regions", count: total },
    ...regions.map((r) => ({ ...r, label: r.name })),
  ];

  return (
    <div role="group" aria-label="Filter by region" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = option.name === value;
        return (
          <button
            key={option.label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.name)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors",
              selected
                ? "border-sea bg-sea text-paper"
                : "border-contour bg-surface text-ink-muted hover:border-contour-strong hover:text-ink",
            )}
          >
            {option.label}
            <span className={cn("tabular-nums", selected ? "text-paper/75" : "text-ink-muted/80")}>
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
