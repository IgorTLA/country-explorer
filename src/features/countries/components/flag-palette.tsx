import { cn } from "@/lib/utils";
import type { FlagColor } from "../types";

type FlagPaletteProps = {
  palette: FlagColor[];
  countryName: string;
  className?: string;
};

/**
 * Faixa com as cores reais da bandeira, cada uma na largura proporcional
 * à área que ocupa. É o elemento de identidade da página do país.
 */
export function FlagPalette({ palette, countryName, className }: FlagPaletteProps) {
  if (palette.length === 0) return null;
  const total = palette.reduce((sum, color) => sum + color.proportion, 0);
  const colors = palette.map((color) => ({
    hex: color.hex,
    share: Math.round((color.proportion / total) * 100),
  }));

  return (
    <figure className={cn("space-y-2", className)}>
      <div
        aria-hidden
        className="flex h-4 overflow-hidden rounded-full ring-1 ring-contour ring-inset"
      >
        {colors.map((color) => (
          <div
            key={color.hex}
            className="h-full"
            style={{ backgroundColor: color.hex, flexGrow: color.share }}
          />
        ))}
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
        <span>Flag colours of {countryName}</span>
        {colors.map((color) => (
          <span key={color.hex} className="inline-flex items-center gap-1.5 tabular-nums">
            <span
              aria-hidden
              className="size-3 rounded-full ring-1 ring-contour-strong"
              style={{ backgroundColor: color.hex }}
            />
            <span className="sr-only">{color.hex}</span>
            {color.share}%
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
