"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINES = [
  { text: "→ Analyzing sales pipeline...", color: "#0066ff" },
  { text: "✓ Found 12 leads to follow up", color: "#16a34a" },
  { text: "→ Drafting email sequences...", color: "#0066ff" },
  { text: "✓ Scheduled 12 emails", color: "#16a34a" },
  { text: "→ Updating CRM records...", color: "#0066ff" },
  { text: "⟳ Running...", color: "#d97706", cursor: true },
];

export function AIAgentMockup() {
  const [visible, setVisible] = useState(1);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setVisible(1);
    let line = 1;
    const typeInterval = setInterval(() => {
      line += 1;
      setVisible(line);
      if (line >= LINES.length) {
        clearInterval(typeInterval);
        setTimeout(() => setCycle((c) => c + 1), 1200);
      }
    }, 450);

    return () => clearInterval(typeInterval);
  }, [cycle]);

  return (
    <div className="w-full max-w-[220px] rounded-lg border border-blue-200 bg-white p-2.5 font-mono text-[9px] leading-relaxed shadow-md sm:max-w-[240px] sm:p-3 sm:text-[11px]">
      {LINES.slice(0, visible).map((line, i) => (
        <motion.div
          key={`${cycle}-${i}`}
          initial={{ opacity: 1, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="break-words"
          style={{ color: line.color }}
        >
          {line.text}
          {line.cursor && (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              █
            </motion.span>
          )}
        </motion.div>
      ))}
      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-primary">
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-primary"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        Agent active
      </div>
    </div>
  );
}
