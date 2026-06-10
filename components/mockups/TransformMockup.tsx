"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function TransformMockup() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 2), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex w-full max-w-[220px] items-stretch gap-0.5 sm:max-w-[260px] sm:gap-1">
      <div className="min-w-0 flex-1 space-y-1 rounded-l-md border border-blue-100 bg-stone-100 p-1.5 sm:p-2">
        <p className="text-[7px] font-semibold text-red-500 sm:text-[8px]">Before</p>
        <AnimatePresence mode="wait">
          {phase === 0 ? (
            <motion.div
              key="before"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.5 }}
              className="space-y-0.5"
            >
              {[60, 35, 75, 28, 50].map((w, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded bg-stone-300"
                  style={{ width: `${w}%`, marginLeft: i % 2 ? 4 : 0 }}
                />
              ))}
              <div className="flex gap-1 pt-1 text-[8px] text-stone-400">
                <span>⏱</span>
                <span>⚠</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="before-dim"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 0.4 }}
              className="space-y-0.5"
            >
              {[60, 35, 75].map((w, i) => (
                <div key={i} className="h-1.5 rounded bg-stone-300" style={{ width: `${w}%` }} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center justify-center px-0.5">
        <motion.span
          className="text-primary"
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.span>
      </div>

      <div className="min-w-0 flex-1 space-y-1 rounded-r-md border border-blue-100 bg-blue-50 p-1.5 sm:p-2">
        <p className="text-[7px] font-semibold text-[#16a34a] sm:text-[8px]">After</p>
        <AnimatePresence mode="wait">
          {phase === 1 ? (
            <motion.div
              key="after"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.5 }}
              className="space-y-1"
            >
              <div className="grid grid-cols-2 gap-0.5">
                <div className="h-3 rounded bg-primary/30" />
                <div className="h-3 rounded bg-primary/20" />
              </div>
              <div className="flex h-6 items-end gap-0.5">
                {[30, 55, 40, 70, 45].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t bg-primary/70"
                    style={{ height: `${h * 0.7}%` }}
                    animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.4}%`] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
                  />
                ))}
              </div>
              <div className="flex gap-1 text-[8px] text-[#16a34a]">
                <span>⚡</span>
                <span>✓</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="after-dim"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 0.35 }}
              className="h-8 rounded bg-primary/10"
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
