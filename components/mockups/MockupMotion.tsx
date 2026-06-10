"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Decorative mockups always animate — isolated from page-level reduced-motion. */
export function MockupMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="never">{children}</MotionConfig>;
}
