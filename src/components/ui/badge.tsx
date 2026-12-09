import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-full bg-pin px-1.5 text-xs leading-5 font-semibold text-ink tabular-nums",
        "dark:text-paper",
        className,
      )}
      {...props}
    />
  );
}
