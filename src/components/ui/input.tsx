import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type InputProps = ComponentProps<"input"> & {
  /** Ícone decorativo exibido à esquerda. */
  icon?: ReactNode;
};

export function Input({ icon, className, ...props }: InputProps) {
  return (
    <div className="relative">
      {icon ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-muted"
        >
          {icon}
        </span>
      ) : null}
      <input
        className={cn(
          "h-12 w-full rounded-md border border-contour bg-surface px-4 text-base text-ink",
          "placeholder:text-ink-muted/80 hover:border-contour-strong",
          "focus-visible:border-sea focus-visible:ring-2 focus-visible:ring-sea/30 focus-visible:outline-none",
          icon && "pl-10",
          className,
        )}
        {...props}
      />
    </div>
  );
}
