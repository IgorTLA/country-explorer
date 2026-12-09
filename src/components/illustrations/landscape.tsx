import { cn } from "@/lib/utils";

type LandscapeProps = {
  /** "hero": faixa larga de colinas (o céu é <Sky>); "panel": versão compacta para painéis. */
  variant?: "hero" | "panel";
  className?: string;
};

/**
 * Colinas em camadas chapadas, no estilo serigrafia da marca:
 * colinas em sálvia, cume em floresta, sol mostarda e três pássaros.
 * Decorativa (aria-hidden); as cores vêm dos tokens.
 */
export function Landscape({ variant = "hero", className }: LandscapeProps) {
  if (variant === "panel") {
    return (
      <svg
        viewBox="0 0 520 260"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
        className={cn("block", className)}
      >
        <rect width="520" height="260" className="fill-sage-mist" />
        <circle cx="350" cy="92" r="42" className="fill-sun" />
        <path
          d="M250 62q8-7 16 0q8-7 16 0M290 42q7-6 14 0q7-6 14 0"
          className="fill-none stroke-forest"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M0 170 90 120 170 155 270 105 370 150 520 110V260H0z" className="fill-sage" />
        <path d="M0 215 120 175 220 203 330 165 520 197V260H0z" className="fill-forest-strong" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 240 1200 220"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={cn("block", className)}
    >
      <path
        d="M0 330 120 290l110 25 130-45 120 30 140-38 140 33 140-37 140 32 160-28V460H0Z"
        className="fill-sage-mist"
      />
      <path
        d="M0 370 150 335l150 25 140-35 160 30 160-35 170 30 150-28 120 23V460H0Z"
        className="fill-sage"
      />
      <path d="M0 405 90 360l90 12 80-27 80 35 80 30v50H0Z" className="fill-forest" />
    </svg>
  );
}

/** Céu do hero: faixas de nuvem, o sol e três pássaros (fica atrás do texto, à direita). */
export function Sky({ className }: { className?: string }) {
  return (
    <svg viewBox="520 20 680 300" aria-hidden className={cn("block", className)}>
      <path
        d="M560 70C700 40 900 60 1180 40v30C950 90 760 80 560 100Z"
        className="fill-sage-mist"
        opacity="0.7"
      />
      <path
        d="M640 130c180-20 340-10 560-25v20c-200 15-380 15-560 25Z"
        className="fill-sage"
        opacity="0.45"
      />
      <circle cx="960" cy="230" r="62" className="fill-sun" />
      <path
        d="M830 120q10-8 20 0q10-8 20 0M880 100q8-7 16 0q8-7 16 0M920 126q8-7 16 0q8-7 16 0"
        className="fill-none stroke-forest dark:stroke-sage"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Borda inferior ondulada do hero, recortada na cor do fundo da página. */
export function WaveEdge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("block h-10 w-full sm:h-14", className)}
    >
      <path d="M0 40C200 0 400 60 640 30 860 4 1020 50 1200 20V60H0Z" className="fill-paper" />
    </svg>
  );
}
