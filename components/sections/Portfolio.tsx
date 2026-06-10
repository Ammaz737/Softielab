"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMotionConfig } from "@/lib/motion";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Platform",
    image: "/portfolio/ecommerce.jpg",
  },
  {
    title: "AI Analytics Dashboard",
    category: "AI Analytics",
    image: "/portfolio/ai-analytics.jpg",
  },
  {
    title: "Mobile Banking App",
    category: "FinTech",
    image: "/portfolio/mobile-banking.jpg",
  },
];

export function Portfolio() {
  const { fadeUp, transition, stagger, viewport } = useMotionConfig();

  return (
    <section id="work" className="noise px-4 py-16 lg:py-[120px] sm:px-6 lg:px-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Portfolio" title="Work That Speaks For Itself" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href="#contact"
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={viewport}
              transition={{ ...transition, delay: i * stagger }}
              className="group relative block aspect-video overflow-hidden rounded-xl border border-white/10 shadow-lg transition-all hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20 transition-all duration-300 group-hover:from-black/70 group-hover:to-black/30" />

              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                <Badge className="w-fit border-white/20 bg-black/30 text-white backdrop-blur-sm">
                  {project.category}
                </Badge>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {project.title}
                  </h3>
                  <span className="shrink-0 text-sm font-medium text-white sm:opacity-0 sm:transition-opacity group-hover:opacity-100 hover:underline">
                    View Project →
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={viewport}
          transition={{ ...transition, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            View All Projects <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
