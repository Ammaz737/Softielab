"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WebAppMockup } from "@/components/mockups/WebAppMockup";
import { MobileAppMockup } from "@/components/mockups/MobileAppMockup";
import { AIAgentMockup } from "@/components/mockups/AIAgentMockup";
import { AIEmployeeMockup } from "@/components/mockups/AIEmployeeMockup";
import { PersonalizedAIMockup } from "@/components/mockups/PersonalizedAIMockup";
import { TransformMockup } from "@/components/mockups/TransformMockup";
import { MockupMotion } from "@/components/mockups/MockupMotion";
import { useCanHover } from "@/hooks/useCanHover";
import { useMotionConfig } from "@/lib/motion";
import type { ReactNode } from "react";

const services: {
  title: string;
  description: string;
  mockup: ReactNode;
}[] = [
  {
    title: "Web Application Development",
    description:
      "Custom, scalable web apps built with modern frameworks. From MVPs to enterprise platforms that grow with your business.",
    mockup: <WebAppMockup />,
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform apps for iOS and Android. Polished experiences that users love and businesses rely on.",
    mockup: <MobileAppMockup />,
  },
  {
    title: "AI Agents",
    description:
      "Intelligent autonomous agents that handle tasks, analyze data, and make decisions around the clock without human intervention.",
    mockup: <AIAgentMockup />,
  },
  {
    title: "AI Employees",
    description:
      "Virtual team members that integrate into your workflow, communicate with stakeholders, and execute tasks like real employees.",
    mockup: <AIEmployeeMockup />,
  },
  {
    title: "Personalized AI Employees",
    description:
      "Custom-trained models built around your business — your tone, your data, your processes. AI that truly understands you.",
    mockup: <PersonalizedAIMockup />,
  },
  {
    title: "Digital Transformation",
    description:
      "End-to-end consulting and execution to modernize your operations with the right technology stack and strategy.",
    mockup: <TransformMockup />,
  },
];

export function Services() {
  const canHover = useCanHover();
  const { fadeUp, transition, stagger, viewport } = useMotionConfig();

  return (
    <section
      id="services"
      className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          viewport={viewport}
          transition={transition}
          className="mb-8 max-w-2xl sm:mb-12 lg:mb-14"
        >
          <p className="font-mono-label mb-3 text-sm font-medium uppercase tracking-widest text-primary sm:mb-4">
            What We Do
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            End-to-End Digital Solutions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:mt-4 sm:text-lg">
            From web apps to AI employees, we build the full stack of your
            digital future.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={viewport}
              transition={{ ...transition, delay: i * stagger }}
              whileHover={canHover ? { y: -4 } : undefined}
              className="group min-w-0 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-950/40 via-slate-900/40 to-slate-950/40 shadow-lg transition-all duration-300 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10"
            >
          <div className="flex h-[160px] items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-blue-900/20 via-blue-950/10 to-cyan-900/20 px-2 sm:h-[180px] sm:px-3 lg:h-[200px]">
                <MockupMotion>{service.mockup}</MockupMotion>
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center gap-1 text-sm text-primary transition-colors hover:text-accent sm:min-h-0"
                >
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
