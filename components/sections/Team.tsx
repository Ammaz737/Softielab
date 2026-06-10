"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Parallax } from "@/components/Parallax";
import { MeetTheTeam } from "@/components/MeetTheTeam";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCountUp } from "@/hooks/useCountUp";
import { useMotionConfig } from "@/lib/motion";

const stats = [
  { count: "12+", label: "Full-Stack Developers" },
  { count: "5+", label: "AI/ML Engineers" },
  { count: "3+", label: "UI/UX Designers" },
];

const teamMembers = [
  {
    id: 1,
    name: "Muhammad Ali",
    role: "Founder & CEO",
    image: "/Muhammad%20Ali.png",
  },
  {
    id: 2,
    name: "Muhammad Ammaz",
    role: "Software Developer",
    image: "/Muhammad%20Ammaz.png",
  },
  {
    id: 3,
    name: "Rehan Ali",
    role: "Senior AI Product Manager",
    image: "/Rehan%20Ali.png",
  },
];

export function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const engineers = useCountUp(20, 2000, true, inView);
  const { fadeUp, transition, stagger, viewport } = useMotionConfig();

  return (
    <section
      id="team"
      className="noise border-t border-white/10 px-4 py-16 lg:py-[120px] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div ref={ref}>
            <SectionHeader
              eyebrow="Why Us"
              title={
                <>
                  {engineers}+ Engineers.
                  <br />
                  One Mission.
                </>
              }
              description="A dedicated team of full-stack engineers, AI/ML specialists, and product designers — all under one roof. We combine deep technical expertise with business acumen to deliver software that drives real impact."
            />
          </div>

          <Parallax speed={0.25} className="relative">
            <div
              className="pointer-events-none absolute -right-8 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-500/[0.12] blur-[80px]"
              aria-hidden
            />
            <div className="relative grid gap-4 sm:grid-cols-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={fadeUp.initial}
                  whileInView={fadeUp.whileInView}
                  viewport={viewport}
                  transition={{ ...transition, delay: i * stagger }}
                  className="card-surface p-6 text-center border-white/10 lg:text-left"
                >
                  <div className="text-4xl font-bold tracking-[-0.03em] text-cyan-400 lg:text-5xl">
                    {stat.count}
                  </div>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </Parallax>
        </div>

        <motion.div
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={viewport}
          transition={{ ...transition, delay: 0.15 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <MeetTheTeam members={teamMembers} moreCount={4} />
        </motion.div>
      </div>
    </section>
  );
}
