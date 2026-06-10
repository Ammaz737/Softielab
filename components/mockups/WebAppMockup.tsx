"use client";

import { motion } from "framer-motion";

export function WebAppMockup() {
  return (
    <div className="w-full max-w-[180px] overflow-hidden rounded-lg border border-blue-200 bg-white shadow-md sm:max-w-[200px] lg:max-w-[220px]">
      <div className="flex items-center gap-1.5 border-b border-blue-100 bg-blue-50 px-2.5 py-2">
        <span className="h-2 w-2 rounded-full" style={{ background: "#ff5f57" }} />
        <span className="h-2 w-2 rounded-full" style={{ background: "#febc2e" }} />
        <span className="h-2 w-2 rounded-full" style={{ background: "#28c840" }} />
        <div className="ml-1 h-3 flex-1 rounded bg-blue-100" />
      </div>
      <div className="space-y-2 p-2.5">
        <div className="h-2.5 w-full rounded bg-blue-100" />
        <div
          className="h-10 rounded"
          style={{
            background: "linear-gradient(135deg, rgba(0,102,255,0.2), transparent)",
          }}
        />
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              className="h-8 rounded border border-blue-200 bg-blue-50"
              animate={{
                opacity: [0.45, 1, 1, 0.45],
                scale: [0.96, 1, 1, 0.96],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                times: [0, 0.2, 0.7, 1],
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
