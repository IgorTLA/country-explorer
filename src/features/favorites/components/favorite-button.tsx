"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsFavorite, useToggleFavorite } from "../hooks/use-favorites";

type FavoriteButtonProps = {
  country: { code: string; name: string };
  /** "icon" para cartões; "full" mostra o texto ao lado da estrela. */
  appearance?: "icon" | "full";
  className?: string;
};

export function FavoriteButton({ country, appearance = "icon", className }: FavoriteButtonProps) {
  const isFavorite = useIsFavorite(country.code);
  const toggle = useToggleFavorite();
  const label = isFavorite
    ? `Remove ${country.name} from favorites`
    : `Add ${country.name} to favorites`;

  return (
    <button
      type="button"
      onClick={() => toggle(country)}
      aria-pressed={isFavorite}
      aria-label={appearance === "icon" ? label : undefined}
      title={appearance === "icon" ? label : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border transition-colors",
        appearance === "icon" ? "size-10" : "h-11 px-4 text-sm font-medium",
        isFavorite
          ? "border-pin bg-pin-soft text-ink"
          : "border-contour bg-surface/90 text-ink-muted hover:border-contour-strong hover:text-ink",
        className,
      )}
    >
      <Star
        aria-hidden
        className={cn("size-5", isFavorite && "fill-pin text-pin")}
        strokeWidth={isFavorite ? 1.5 : 2}
      />
      {appearance === "full" ? (isFavorite ? "Saved to favorites" : "Save to favorites") : null}
    </button>
  );
}
