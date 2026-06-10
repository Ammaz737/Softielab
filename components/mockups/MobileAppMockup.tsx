"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function HomeScreen() {
  return (
    <div className="flex h-full flex-col gap-1.5 p-2">
      <div className="h-2 w-3/4 rounded bg-blue-100" />
      <div className="h-6 flex-1 rounded bg-blue-50" />
      <div className="h-2 rounded bg-primary/40" />
      <div className="h-2 rounded bg-blue-100" />
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="flex h-full flex-col items-center gap-1.5 p-2">
      <div className="h-5 w-5 rounded-full bg-primary/50" />
      <div className="flex w-full gap-1">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-3 flex-1 rounded bg-blue-100" />
        ))}
      </div>
      {[1, 2, 3].map((n) => (
        <div key={n} className="h-1.5 w-full rounded bg-blue-50" />
      ))}
    </div>
  );
}

function DashboardScreen() {
  return (
    <div className="flex h-full flex-col gap-1.5 p-2">
      <div className="flex h-8 items-end gap-0.5">
        {[40, 65, 35, 80, 50].map((h, i) => (
          <motion.div
            key={i}
            className="origin-bottom flex-1 rounded-t bg-primary/60"
            style={{ height: `${h}%` }}
            animate={{ scaleY: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1">
        <div className="h-4 rounded bg-blue-100" />
        <div className="h-4 rounded bg-blue-50" />
      </div>
    </div>
  );
}

const screens = [HomeScreen, ProfileScreen, DashboardScreen];

export function MobileAppMockup() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % screens.length), 2000);
    return () => clearInterval(id);
  }, []);

  const Screen = screens[index];

  return (
    <div className="relative h-[86px] w-12 overflow-hidden rounded-xl border-2 border-blue-200 bg-white shadow-md sm:h-[100px] sm:w-14">
      <div className="mx-auto mt-1 h-1 w-4 rounded-full bg-blue-200" />
      <div className="relative h-[calc(100%-12px)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 1, y: -12 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
