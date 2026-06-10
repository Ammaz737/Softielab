"use client";

import { motion } from "framer-motion";
import { useMotionConfig } from "@/lib/motion";

const technologies = [
  "React",
  "Node.js",
  "Python",
  "AWS",
  "OpenAI",
  "Flutter",
  "TypeScript",
  "MongoDB",
  "Docker",
  "Next.js",
];

export function Clients() {
  const { fadeUp, transition, viewport } = useMotionConfig();

  return (
    <section
      id="clients"
      className="border-t border-white/10 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={viewport}
          transition={transition}
          className="text-center"
        >
          <p className="font-mono-label mb-3 text-sm font-medium uppercase tracking-widest text-accent sm:mb-4">
            Built with World-Class Tech
          </p>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            Technologies We Love
          </h2>
        </motion.div>

        <div className="clients-marquee relative overflow-hidden py-12 sm:py-16">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20 lg:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20 lg:w-32" />

          <div className="clients-marquee__track flex gap-8 sm:gap-12">
            {[...technologies, ...technologies].map((tech, index) => (
              <motion.span
                key={`${tech}-${index}`}
                className="whitespace-nowrap text-lg font-semibold text-text-muted sm:text-xl"
                initial={{ opacity: 0.6 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
