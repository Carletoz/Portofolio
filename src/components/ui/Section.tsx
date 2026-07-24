import { motion, type MotionStyle } from "framer-motion";
import type { ReactNode, Ref } from "react";
import { revealItem, staggerContainer, viewportOnce } from "../../lib/motion";
import { cn } from "../../lib/cn";

export interface SectionProps {
  /** DOM id AND anchor target. Heading id is derived as `${id}-title`. */
  id: string;
  /**
   * Section heading text. Optional — omit to skip Section's own header
   * block entirely (e.g. Contact, which renders a bespoke two-line
   * gradient h2 inside its own two-column layout instead of the shared
   * eyebrow/title/description slot). When omitted, the caller MUST render
   * its own single heading with `id={`${id}-title`}` somewhere in
   * `children` so this Section's `aria-labelledby` keeps resolving.
   * Additive/optional: existing callers that always pass `title` keep
   * byte-identical behaviour.
   */
  title?: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
  align?: "left" | "center"; // default "left"
  tone?: "base" | "band"; // default "base" -> band = bg-surface-1
  width?: "prose" | "default"; // prose = max-w-4xl, default = max-w-7xl
  /** Decorative layer rendered inside the section, behind content. */
  backdrop?: ReactNode;
  /**
   * Optional ref forwarded to the internal header block. Lets a caller run
   * its own `useParallax(ref, distance)` and pass the resulting MotionValue
   * back in via `headerStyle` — Section stays the single owner of the
   * header's entrance variants while the caller owns the scroll-linked
   * transform. Additive/optional: omit both for identical behaviour to a
   * caller with no parallax needs.
   */
  headerRef?: Ref<HTMLDivElement>;
  /** Optional style (e.g. scroll-linked `y`) applied to the header block. */
  headerStyle?: MotionStyle;
  className?: string;
  children: ReactNode;
}

export default function Section({
  id,
  title,
  eyebrow,
  description,
  align = "left",
  tone = "base",
  width = "default",
  backdrop,
  headerRef,
  headerStyle,
  className,
  children,
}: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "relative scroll-mt-24 py-24 md:py-32",
        tone === "band" && "bg-surface-1",
        className,
      )}
    >
      {backdrop ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {backdrop}
        </div>
      ) : null}

      <div
        className={cn(
          "mx-auto w-full px-6",
          width === "prose" ? "max-w-4xl" : "max-w-7xl",
        )}
      >
        {title ? (
          <motion.div
            ref={headerRef}
            style={headerStyle}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className={cn(
              "mb-12 md:mb-16",
              align === "center" && "text-center mx-auto",
            )}
          >
            {eyebrow ? (
              <motion.p
                variants={revealItem}
                className="text-eyebrow uppercase text-primary"
              >
                {eyebrow}
              </motion.p>
            ) : null}
            <motion.h2 id={titleId} variants={revealItem} className="text-h2 mt-3">
              {title}
            </motion.h2>
            {description ? (
              <motion.p
                variants={revealItem}
                className={cn(
                  "text-body text-ink-muted mt-4 max-w-2xl",
                  align === "center" && "mx-auto",
                )}
              >
                {description}
              </motion.p>
            ) : null}
          </motion.div>
        ) : null}

        {children}
      </div>
    </section>
  );
}
