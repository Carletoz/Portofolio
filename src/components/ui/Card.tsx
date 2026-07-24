import { motion, type HTMLMotionProps } from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { cn } from "../../lib/cn";

export type CardVariant = "flat" | "raised" | "spotlight";

export interface CardProps extends HTMLMotionProps<"div"> {
  variant?: CardVariant;
  as?: "div" | "article" | "li";
  /** Disables the default `p-6`. Use for image-bleed cards. */
  bare?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  flat: "bg-surface-2 border-hairline/40 hover:border-primary/40",
  raised: "bg-surface-3 shadow-elevated border-hairline/50",
  spotlight:
    "bg-surface-2 border-hairline/40 hover:-translate-y-1 hover:border-primary/40",
};

export default function Card({
  variant = "flat",
  as = "div",
  bare = false,
  className,
  onPointerMove,
  ...rest
}: CardProps) {
  // `CardProps` publicly extends `HTMLMotionProps<"div">`, so every consumer
  // already types this component against `div`. Narrowing the union of
  // possible tag components back to that single type keeps the JSX call
  // below type-safe without an `any`/`@ts-ignore` escape hatch.
  const MotionTag = (
    as === "article" ? motion.article : as === "li" ? motion.li : motion.div
  ) as typeof motion.div;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (variant === "spotlight" && e.pointerType === "mouse") {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <MotionTag
      onPointerMove={handlePointerMove}
      className={cn(
        "rounded-card border transition-[transform,border-color,box-shadow] duration-300 ease-expo",
        !bare && "p-6",
        VARIANT_CLASSES[variant],
        variant === "spotlight" && "spotlight",
        className,
      )}
      {...rest}
    />
  );
}
