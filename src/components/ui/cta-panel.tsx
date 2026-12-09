import type { ReactNode } from "react";
import { Landscape } from "@/components/illustrations/landscape";
import { cn } from "@/lib/utils";

type CtaPanelProps = {
  title: string;
  description?: ReactNode;
  action: ReactNode;
  /** Nível do título; o padrão é h2. */
  headingLevel?: "h2" | "h3";
  role?: "status" | "alert";
  className?: string;
};

/** Painel floresta com uma paisagem de um lado e uma única ação do outro. */
export function CtaPanel({
  title,
  description,
  action,
  headingLevel: Heading = "h2",
  role,
  className,
}: CtaPanelProps) {
  return (
    <section
      role={role}
      className={cn(
        "flex flex-wrap overflow-hidden rounded-panel bg-forest text-on-forest",
        className,
      )}
    >
      <Landscape variant="panel" className="min-h-52 flex-[1_1_320px]" />
      <div className="flex flex-[1_1_320px] flex-col items-start justify-center p-8 sm:p-10">
        <Heading className="font-display text-3xl leading-tight font-bold text-balance">
          {title}
        </Heading>
        {description ? (
          <p className="mt-3 max-w-md leading-relaxed text-on-forest/90">{description}</p>
        ) : null}
        <div className="mt-6">{action}</div>
      </div>
    </section>
  );
}
