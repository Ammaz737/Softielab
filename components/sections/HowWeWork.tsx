"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useThreadSequence } from "@/hooks/useThreadSequence";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const steps: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We dive deep into your goals, users, and challenges to map the right solution before writing a single line of code.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description:
      "Wireframes, prototypes, and UX flows that align stakeholders and validate ideas before development begins.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Agile development with weekly demos, transparent progress updates, and rigorous quality assurance throughout.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Deployment, performance monitoring, and ongoing support to ensure your product succeeds long after launch day.",
    icon: Rocket,
  },
];

const RADIUS = 140;
const CENTER = 200;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const THREAD_TRANSITION = { duration: 0.9, ease: EASE };

function getNodePosition(index: number) {
  const angle = (-90 + index * 90) * (Math.PI / 180);
  return {
    x: CENTER + RADIUS * Math.cos(angle),
    y: CENTER + RADIUS * Math.sin(angle),
  };
}

function CircularProcess() {
  const { threadProgress, activeStep, descVisible, jumpToStep } =
    useThreadSequence(steps.length);

  const threadOffset = CIRCUMFERENCE * (1 - threadProgress);
  const current = steps[activeStep];
  const CurrentIcon = current.icon;

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <div className="relative mx-auto aspect-square w-full max-w-[600px]">
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
            strokeDasharray="5 7"
          />
          <motion.circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="rgba(0,212,255,0.3)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            transform={`rotate(-90 ${CENTER} ${CENTER})`}
            initial={false}
            animate={{ strokeDashoffset: threadOffset }}
            transition={THREAD_TRANSITION}
          />
          <motion.circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            transform={`rotate(-90 ${CENTER} ${CENTER})`}
            initial={false}
            animate={{ strokeDashoffset: threadOffset }}
            transition={THREAD_TRANSITION}
          />
        </svg>

        <div className="absolute inset-[14%] z-10 flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-slate-900/60 shadow-lg shadow-blue-500/10 backdrop-blur-xl">
          <AnimatePresence mode="wait">
            {descVisible && (
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex h-full w-[88%] max-w-[300px] flex-col items-center justify-center px-4 py-5 text-center"
              >
                <div className="mx-auto mb-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10">
                  <CurrentIcon className="h-5 w-5 text-cyan-400" strokeWidth={1.75} />
                </div>
                <p className="font-mono-label mb-1 shrink-0 text-[10px] font-semibold uppercase tracking-widest text-cyan-400">
                  Step {current.number}
                </p>
                <h3 className="shrink-0 text-base font-bold tracking-[-0.02em] sm:text-lg">
                  {current.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {current.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {steps.map((step, i) => {
          const pos = getNodePosition(i);
          const isActive = i === activeStep && descVisible;
          const isPast = i < activeStep || (i === activeStep && descVisible);

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => jumpToStep(i)}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(pos.x / 400) * 100}%`,
                top: `${(pos.y / 400) * 100}%`,
              }}
              aria-label={`Step ${step.number}: ${step.title}`}
              aria-current={isActive ? "step" : undefined}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.12 : isPast ? 1 : 0.92,
                  borderColor: isActive
                    ? "rgba(0,212,255,1)"
                    : isPast
                      ? "rgba(0,212,255,0.5)"
                      : "rgba(255,255,255,0.1)",
                  boxShadow: isActive
                    ? "0 0 24px rgba(0,212,255,0.35)"
                    : "none",
                }}
                transition={{ duration: 0.35, ease: EASE }}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full border-2 bg-slate-900 font-mono-label text-sm font-semibold sm:h-14 sm:w-14 sm:text-base",
                  isActive
                    ? "text-cyan-400"
                    : isPast
                      ? "text-cyan-400/60"
                      : "text-muted"
                )}
              >
                {step.number}
              </motion.div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center gap-2.5">
        {steps.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => jumpToStep(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === activeStep && descVisible ? "w-7 bg-cyan-400" : "w-1.5 bg-white/20"
            )}
            aria-label={`Go to step ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function MobileProcess() {
  const { threadProgress, activeStep, descVisible, jumpToStep } =
    useThreadSequence(steps.length);

  return (
    <div className="relative pl-12">
      <div className="absolute bottom-2 left-[22px] top-2 w-0.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="w-full origin-top bg-cyan-400"
          initial={false}
          animate={{ scaleY: threadProgress }}
          transition={THREAD_TRANSITION}
          style={{ height: "100%" }}
        />
      </div>

      <div className="flex flex-col gap-4">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = i === activeStep && descVisible;
          const isPast = i < activeStep;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => jumpToStep(i)}
              className="relative w-full text-left"
            >
              <div
                className={cn(
                  "absolute -left-[3.25rem] flex h-11 w-11 items-center justify-center rounded-full border-2 bg-slate-900 font-mono-label text-sm font-semibold transition-all duration-300",
                  isActive
                    ? "border-cyan-400 text-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.25)]"
                    : isPast
                      ? "border-cyan-400/50 text-cyan-400/70"
                      : "border-white/10 text-muted"
                )}
              >
                {step.number}
              </div>

              <div
                className={cn(
                  "card-surface rounded-xl border p-4 transition-all duration-300",
                  isActive
                    ? "border-cyan-500/40 shadow-[0_8px_28px_rgba(0,212,255,0.12)]"
                    : "border-white/10 opacity-50"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10">
                    <Icon className="h-4 w-4 text-cyan-400" />
                  </div>
                  <h3 className="text-base font-bold">{step.title}</h3>
                </div>
                <AnimatePresence>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="mt-3 overflow-hidden text-sm leading-relaxed text-muted"
                    >
                      {step.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HowWeWork() {
  return (
    <section className="noise relative border-t border-white/10 px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[100px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="How We Work"
          title="From Idea to Impact"
          description="A proven four-step process that turns ambitious ideas into production-ready software — on time and on budget."
          center
        />

        <div className="hidden lg:flex lg:justify-center">
          <CircularProcess />
        </div>
        <div className="lg:hidden">
          <MobileProcess />
        </div>
      </div>
    </section>
  );
}
