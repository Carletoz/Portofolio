import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { RefObject } from "react";
import { MOTION_LIMITS } from "./motion";

/**
 * Continuous ±distance px travel across the target's viewport pass.
 * Returns a flat 0 MotionValue when the user prefers reduced motion.
 * BUDGET: 3 call sites max — Hero panel, Services header, CaseStudies header.
 */
export function useParallax(
  ref: RefObject<HTMLElement | null>,
  distance: number = MOTION_LIMITS.parallaxY,
): MotionValue<number> {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  return useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [distance, -distance],
  );
}

/**
 * 0 → 1 progress for the Process timeline rail. Bound to `scaleY`.
 * Returns a constant 1 under reduced motion (rail renders fully drawn).
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
): MotionValue<number> {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  return useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0, 1]);
}
