"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsFavorite, useToggleFavorite } from "../hooks/use-favorites";

type FavoriteButtonProps = {
  country: { code: string; name: string };
  /** "icon" para cartões; "full" é o botão principal da página do país. */
  appearance?: "icon" | "full";
  className?: string;
};

export function FavoriteButton({ country, appearance = "icon", className }: FavoriteButtonProps) {
  const isFavorite = useIsFavorite(country.code);
  const toggle = useToggleFavorite();
  const label = isFavorite
    ? `Remove ${country.name} from favorites`
    : `Save ${country.name} to favorites`;

  return (
    <button
      type="button"
      onClick={() => toggle(country)}
      aria-pressed={isFavorite}
      aria-label={appearance === "icon" ? label : undefined}
      title={appearance === "icon" ? label : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-full border font-semibold text-on-sun transition-colors",
        appearance === "icon" ? "size-11" : "h-12 px-6 text-[15px]",
        isFavorite
          ? "border-sun bg-sun-soft text-ink"
          : appearance === "icon"
            ? "border-line bg-surface text-ink hover:border-line-strong"
            : "border-sun bg-sun hover:bg-sun-strong",
        className,
      )}
    >
      <Star
        aria-hidden
        className={cn("size-[18px]", isFavorite && "fill-sun text-sun")}
        strokeWidth={2}
      />
      {appearance === "full" ? (isFavorite ? "Saved to favorites" : "Save to favorites") : null}
    </button>
  );
}
