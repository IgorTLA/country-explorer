"use client";

import {
  Compass,
  Flower2,
  Globe,
  Landmark,
  Mountain,
  Snowflake,
  Sun,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const REGION_ICONS: Record<string, LucideIcon> = {
  Africa: Sun,
  Americas: Mountain,
  Antarctic: Snowflake,
  Asia: Flower2,
  Europe: Landmark,
  Oceania: Waves,
};

type RegionFilterProps = {
  regions: { name: string; count: number }[];
  total: number;
  value: string | null;
  onChange: (region: string | null) => void;
};

/** Filtro por região: um botão alternável por região, com ícone num círculo e a contagem. */
export function RegionFilter({ regions, total, value, onChange }: RegionFilterProps) {
  const options = [
    { name: null, label: "All regions", count: total, Icon: Compass },
    ...regions.map((region) => ({
      ...region,
      label: region.name,
      Icon: REGION_ICONS[region.name] ?? Globe,
    })),
  ];

  return (
    <div
      role="group"
      aria-label="Filter by region"
      className="flex flex-wrap justify-center gap-x-4 gap-y-5 sm:gap-x-7"
    >
      {options.map(({ name, label, count, Icon }) => {
        const selected = name === value;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(name)}
            className={cn(
              "group flex min-w-18 flex-col items-center gap-2 rounded-xl text-sm font-medium transition-colors",
              selected ? "font-semibold text-ink" : "text-ink-muted hover:text-ink",
            )}
          >
            <span
              className={cn(
                "grid size-14 place-items-center rounded-full transition-colors",
                selected
                  ? "bg-forest text-sun"
                  : "bg-sage-soft text-moss group-hover:bg-sage-mist/60",
              )}
            >
              <Icon aria-hidden className="size-6" strokeWidth={1.8} />
            </span>
            {label}
            <span className="-mt-1.5 text-[13px] font-normal text-ink-muted tabular-nums">
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
