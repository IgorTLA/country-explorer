import Image from "next/image";
import { cn } from "@/lib/utils";
import type { CountrySummary } from "../types";

type CountryFlagProps = {
  country: Pick<CountrySummary, "name" | "flag">;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Bandeira em proporção 3:2 com fundo neutro (bandeiras têm proporções variadas). */
export function CountryFlag({ country, sizes, priority, className }: CountryFlagProps) {
  const src = country.flag.png || country.flag.svg;

  return (
    <div className={cn("relative aspect-[3/2] overflow-hidden bg-sea-soft", className)}>
      {src ? (
        <Image
          src={src}
          alt={`Flag of ${country.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain"
        />
      ) : (
        <span
          role="img"
          aria-label={`Flag of ${country.name}`}
          className="grid h-full place-items-center text-5xl"
        >
          {country.flag.emoji || "🏳️"}
        </span>
      )}
    </div>
  );
}
