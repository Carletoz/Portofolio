import type { Transition, Variants } from "framer-motion";

/* Explicit tuple annotation, NOT `as const`.
   `as const` produces `readonly [number,number,number,number]`, which does
   not satisfy framer-motion's mutable `BezierDefinition` under strict TS. */
export const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_SOFT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const DURATION = { fast: 0.25, base: 0.5, slow: 0.8 } as const;

/** Distance budget. Nothing in the app may exceed these. */
export const MOTION_LIMITS = {
  revealY: 24,
  slideX: 24,
  parallaxY: 40,   // hard cap from the proposal
  hoverLift: 4,
} as const;

const base: Transition = { duration: DURATION.base, ease: EASE_EXPO };
const slow: Transition = { duration: DURATION.slow, ease: EASE_EXPO };

/** Shared viewport config — replaces 7 copies of `viewport={{ once: true }}`. */
export const viewportOnce = { once: true, amount: 0.25 } as const;

/** Parent orchestrator. Children inherit `hidden`/`visible` automatically. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

/** Tighter stagger for dense lists (Hero feature rows, tag groups). */
export const staggerTight: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

/** The default child. Used by every card, heading block and list item. */
export const revealItem: Variants = {
  hidden: { opacity: 0, y: MOTION_LIMITS.revealY },
  visible: { opacity: 1, y: 0, transition: slow },
};

/** Standalone (non-orchestrated) fade-up. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: MOTION_LIMITS.revealY },
  visible: { opacity: 1, y: 0, transition: base },
};

/** Process timeline steps. */
export const slideInX: Variants = {
  hidden: { opacity: 0, x: -MOTION_LIMITS.slideX },
  visible: { opacity: 1, x: 0, transition: base },
};

/** Contact form panel. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: slow },
};

/** Navbar mobile drawer (AnimatePresence). */
export const collapse: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: "auto", transition: base },
};
