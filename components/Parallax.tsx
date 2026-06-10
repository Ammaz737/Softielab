"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Movement intensity — 0.2 subtle, 1 strong */
  speed?: number;
  direction?: "up" | "down";
}

export function Parallax({
  children,
  className,
  speed = 0.4,
  direction = "up",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const distance = speed * 100;
  const y = useTransform(scrollYProgress, [0, 1], [
    direction === "up" ? distance : -distance,
    direction === "up" ? -distance : distance,
  ]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface ParallaxScrollProps {
  children?: ReactNode;
  className?: string;
  /** Multiplier on window scrollY — e.g. 0.1 moves 100px per 1000px scroll */
  factor?: number;
}

/** For fixed/absolute elements tied to page scroll */
export function ParallaxScroll({
  children,
  className,
  factor = 0.15,
}: ParallaxScrollProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => (prefersReducedMotion ? 0 : v * factor));

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

interface SectionParallaxProps {
  children: ReactNode;
  className?: string;
}

/** Wraps a full section — background layer moves slower than content */
export function SectionParallax({ children, className }: SectionParallaxProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const contentY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  if (prefersReducedMotion) {
    return <section className={className}>{children}</section>;
  }

  return (
    <section ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ y: bgY }}
      >
        <div className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/[0.04] blur-[80px]" />
      </motion.div>
      <motion.div style={{ y: contentY }}>{children}</motion.div>
    </section>
  );
}
