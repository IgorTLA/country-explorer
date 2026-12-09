import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  /** Use "alert" para erros, para que leitores de tela anunciem a mensagem. */
  role?: "status" | "alert";
};

export function EmptyState({ icon, title, description, action, className, role }: EmptyStateProps) {
  return (
    <div
      role={role}
      className={cn(
        "flex flex-col items-center rounded-lg border border-dashed border-contour-strong px-6 py-14 text-center",
        className,
      )}
    >
      {icon ? (
        <div aria-hidden className="mb-4 text-ink-muted [&_svg]:size-8">
          {icon}
        </div>
      ) : null}
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-2 max-w-md text-ink-muted">{description}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
