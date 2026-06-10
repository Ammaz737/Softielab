"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function useMotionConfig() {
  const prefersReducedMotion = useReducedMotion();

  return {
    prefersReducedMotion,
    // Never start at opacity 0 — content must always be readable.
    // Reduced-motion / skipped animations otherwise leave sections invisible.
    fadeUp: {
      initial: { opacity: 1, y: prefersReducedMotion ? 0 : 20 },
      whileInView: { opacity: 1, y: 0 },
    },
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.5, ease: EASE },
    stagger: prefersReducedMotion ? 0 : 0.08,
    viewport: { once: true, amount: 0.05 },
  };
}
