import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * primary = sol (uma ação principal por tela), secondary = floresta,
 * outline = neutro, ghost = só texto.
 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "icon";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-sun text-on-sun hover:bg-sun-strong",
  secondary: "bg-forest text-on-forest hover:bg-forest-strong",
  outline: "border border-line-strong bg-surface text-ink hover:border-moss",
  ghost: "text-ink-muted hover:bg-sage-soft hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 gap-1.5 px-4 text-sm",
  md: "h-12 gap-2 px-6 text-[15px]",
  icon: "size-11",
};

/** Classes de botão, reutilizáveis em links (`<Link className={buttonClasses()}>`). */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-full font-semibold transition-colors",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
