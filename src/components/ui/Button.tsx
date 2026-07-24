import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

interface ButtonBase {
  variant?: "primary" | "ghost"; // default "primary"
  size?: "md" | "lg"; // default "md"
  className?: string;
  children: ReactNode;
}

type AsButton = ButtonBase & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type AsLink = ButtonBase & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a"; href: string };

export type ButtonProps = AsButton | AsLink;

const VARIANT_CLASSES: Record<NonNullable<ButtonBase["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-primary to-secondary-mid text-surface-0 font-bold hover:shadow-glow-primary",
  ghost:
    "bg-surface-3/70 text-ink border border-hairline/50 hover:border-primary/50 hover:bg-surface-3",
};

const SIZE_CLASSES: Record<NonNullable<ButtonBase["size"]>, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-4 text-base",
};

const BASE_CLASSES =
  "rounded-full inline-flex items-center justify-center gap-2 transition-all duration-300 ease-expo focus-ring disabled:opacity-60 disabled:cursor-not-allowed";

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  if (rest.as === "a") {
    const { as: _as, ...anchorProps } = rest;
    void _as;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _as, ...buttonProps } = rest;
  void _as;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
