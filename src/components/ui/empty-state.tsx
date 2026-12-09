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
        "flex flex-col items-center rounded-panel bg-hero px-6 py-14 text-center",
        className,
      )}
    >
      {icon ? (
        <div
          aria-hidden
          className="mb-5 grid size-16 place-items-center rounded-full bg-sage-soft text-moss [&_svg]:size-7"
        >
          {icon}
        </div>
      ) : null}
      <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-2 max-w-md text-ink-muted">{description}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
