import { cn } from "@/lib/utils";

/** Marca: o sol nascendo atrás de um pico (mesmo desenho do favicon). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-9 shrink-0", className)}>
      <circle cx="40" cy="24" r="14" className="fill-sun" />
      <path d="M4 52 L22 24 L31 37 L38 28 L60 52 Z" className="fill-forest dark:fill-sage" />
      <path d="M22 24 L27 31.5 L24 30 L21 33 L18.6 29.2 Z" className="fill-paper" />
    </svg>
  );
}
