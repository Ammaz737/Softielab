"use client";

import { motion } from "framer-motion";

export function AIEmployeeMockup() {
  return (
    <div className="w-full max-w-[220px] space-y-2 rounded-lg border border-blue-200 bg-white p-2.5 shadow-md sm:max-w-[240px] sm:space-y-2.5 sm:p-3">
      <div className="flex items-center gap-1.5 border-b border-blue-100 pb-2 sm:gap-2">
        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-white sm:h-6 sm:w-6 sm:text-[9px]">
          AI
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-semibold leading-tight text-foreground sm:text-[10px]">
            Aria — AI Employee
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 text-[8px] text-[#16a34a] sm:text-[9px]">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-[#16a34a]"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          Online
        </div>
      </div>

      {[
        { label: "Sent weekly report to CEO", done: true },
        { label: "Updated lead tracker in CRM", done: true },
        { label: "Processing 8 new inquiries...", done: false },
      ].map((task) => (
        <div key={task.label} className="flex items-center gap-1.5 text-[9px] sm:gap-2 sm:text-[10px]">
          <div
            className={`flex h-3 w-3 shrink-0 items-center justify-center rounded border ${
              task.done
                ? "border-[#16a34a] bg-[#16a34a]/15 text-[#16a34a]"
                : "border-primary bg-primary/10"
            }`}
          >
            {task.done && "✓"}
          </div>
          <span className="min-w-0 flex-1 leading-snug text-muted">{task.label}</span>
          {task.done ? (
            <span className="shrink-0 text-[8px] text-[#16a34a] sm:text-[9px]">✓ Done</span>
          ) : (
            <div className="h-1 w-10 shrink-0 overflow-hidden rounded-full bg-blue-100 sm:w-12">
              <motion.div
                className="h-full rounded-full bg-primary"
                animate={{ width: ["20%", "80%", "20%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
