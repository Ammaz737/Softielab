"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParallaxScroll } from "@/components/Parallax";
import { useCountUp } from "@/hooks/useCountUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMotionConfig } from "@/lib/motion";

function Stat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(value, 1800, true, inView);

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center px-4 py-3 text-center sm:px-8">
      <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {count}
        {suffix}
      </span>
      <span className="mt-1.5 text-sm font-medium text-muted sm:text-base">
        {label}
      </span>
    </div>
  );
}

export function Hero() {
  const { transition, stagger } = useMotionConfig();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const headlineY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -80]
  );
  const statsY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -40]
  );

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger } },
  };

  const item = {
    hidden: { opacity: 1, y: prefersReducedMotion ? 0 : 24 },
    show: { opacity: 1, y: 0, transition },
  };

  return (
    <section
      ref={sectionRef}
      className="noise relative flex min-h-screen flex-col overflow-hidden px-4 pt-16"
    >
      <ParallaxScroll
        factor={0.06}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(0,102,255,0.12),transparent_60%)]"
      />
      <ParallaxScroll
        factor={0.14}
        className="pointer-events-none absolute -inset-[10%] opacity-80"
      >
        <div className="hero-grid h-full w-full" aria-hidden />
      </ParallaxScroll>

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center pb-8 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/[0.08] px-4 py-1.5 text-sm text-foreground">
            ✦ Trusted by 50+ businesses
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          style={{ y: headlineY }}
          className="mt-8 text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]"
        >
          We Build Software
          <br />
          That Actually
          <br />
          <span className="gradient-text">Changes Things.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-[520px] text-base text-muted sm:text-lg"
        >
          From web apps to AI employees — SoftiLab delivers end-to-end digital
          solutions for businesses that want to lead.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg">
            <a href="#work">See Our Work</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#contact">Talk to Us</a>
          </Button>
        </motion.div>

        <motion.div
          variants={item}
          style={{ y: statsY }}
          className="mt-14 flex w-full max-w-2xl items-stretch divide-x divide-border"
        >
          <Stat value={20} suffix="+" label="Engineers" />
          <Stat value={50} suffix="+" label="Projects Delivered" />
          <Stat value={100} suffix="%" label="Client Satisfaction" />
        </motion.div>
      </motion.div>

      <a
        href="#services"
        className="relative z-10 flex shrink-0 justify-center pb-8 pt-4 text-muted transition-colors hover:text-foreground"
        aria-label="Scroll to services"
      >
        <ChevronDown className="h-5 w-5 animate-[bounce_2s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}
