import Image from "next/image";
import { cn } from "@/lib/utils";
import type { CountrySummary } from "../types";

type CountryFlagProps = {
  country: Pick<CountrySummary, "name" | "flag">;
  sizes: string;
  priority?: boolean;
  /** "contain" mostra a bandeira inteira; "cover" preenche o quadro (cartões). */
  fit?: "contain" | "cover";
  className?: string;
};

/** Bandeira em proporção 3:2 sobre fundo sálvia (bandeiras têm proporções variadas). */
export function CountryFlag({
  country,
  sizes,
  priority,
  fit = "contain",
  className,
}: CountryFlagProps) {
  const src = country.flag.png || country.flag.svg;

  return (
    <div className={cn("relative aspect-[3/2] overflow-hidden bg-sage-mist", className)}>
      {src ? (
        <Image
          src={src}
          alt={`Flag of ${country.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "cover" ? "object-cover" : "object-contain"}
        />
      ) : (
        <span
          role="img"
          aria-label={`Flag of ${country.name}`}
          className="grid h-full place-items-center text-6xl"
        >
          {country.flag.emoji || "🏳️"}
        </span>
      )}
    </div>
  );
}
