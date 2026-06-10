"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

const TAGS = ["tone", "style", "SOPs", "products"];
const USE_CASES = [
  "Handles client emails",
  "Books meetings",
  "Writes proposals",
];

export function PersonalizedAIMockup() {
  const [tagIndex, setTagIndex] = useState(1);
  const [useIndex, setUseIndex] = useState(0);

  useEffect(() => {
    const tagId = setInterval(() => {
      setTagIndex((i) => (i % TAGS.length) + 1);
    }, 800);
    return () => clearInterval(tagId);
  }, []);

  useEffect(() => {
    const useId = setInterval(() => {
      setUseIndex((i) => (i + 1) % USE_CASES.length);
    }, 2500);
    return () => clearInterval(useId);
  }, []);

  return (
    <div className="w-full max-w-[240px] space-y-1.5 sm:max-w-[260px] sm:space-y-2">
      <div className="flex items-center justify-center gap-0.5 sm:gap-1">
        <Node title="Your Data">
          <div className="flex flex-wrap justify-center gap-0.5">
            {TAGS.slice(0, tagIndex).map((tag) => (
              <motion.span
                key={tag}
                initial={{ opacity: 1, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded px-1 py-0.5 text-[8px] text-primary"
                style={{ background: "rgba(0,102,255,0.12)" }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </Node>

        <Arrow />

        <Node title="Fine-tuning">
          <div className="grid grid-cols-3 gap-0.5 p-0.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="h-1 w-1 rounded-full bg-primary"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        </Node>

        <Arrow />

        <Node title="Your AI">
          <div className="flex flex-col items-center gap-0.5">
            <motion.div
              className="h-4 w-4 rounded bg-primary/40"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-center text-[7px] leading-tight text-muted">
              Trained for SoftiLab
            </span>
          </div>
        </Node>
      </div>

      <div className="h-4 text-center text-[8px] text-primary sm:text-[9px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={useIndex}
            initial={{ opacity: 1, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 1, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            {USE_CASES[useIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Node({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[44px] w-[58px] flex-col items-center justify-center rounded-md border border-blue-200 bg-blue-50 p-0.5 sm:min-h-[52px] sm:w-[72px] sm:p-1">
      <p className="mb-0.5 text-[7px] font-semibold text-foreground sm:mb-1 sm:text-[8px]">{title}</p>
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <motion.span
      className="shrink-0 text-[8px] text-primary sm:text-[10px]"
      animate={{ x: [0, 2, 0] }}
      transition={{ duration: 1.2, repeat: Infinity }}
    >
      →
    </motion.span>
  );
}
