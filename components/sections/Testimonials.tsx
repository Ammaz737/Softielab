"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMotionConfig } from "@/lib/motion";

const testimonials = [
  {
    quote:
      "SoftiLab built our entire e-commerce platform in record time. The team was professional, communicative, and delivered beyond expectations.",
    name: "Ahmed R.",
    role: "Retail CEO",
    initials: "AR",
  },
  {
    quote:
      "Their AI agent solution cut our customer support costs by 60%. Absolutely game-changing technology for our operations.",
    name: "Sara M.",
    role: "SaaS Founder",
    initials: "SM",
  },
  {
    quote:
      "From idea to launch in 8 weeks. SoftiLab made the impossible feel easy and kept us informed every step.",
    name: "Usman K.",
    role: "Startup Co-Founder",
    initials: "UK",
  },
  {
    quote:
      "The personalized AI employee they built handles 80% of our ops. Better than we ever imagined it could be.",
    name: "Fatima A.",
    role: "Operations Director",
    initials: "FA",
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <Card className="h-full shrink-0 snap-start sm:shrink">
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-4 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          ))}
        </div>
        <p className="flex-1 text-base italic leading-relaxed text-muted sm:text-sm">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-xs font-semibold text-white">
            {testimonial.initials}
          </div>
          <div>
            <p className="text-sm font-semibold">{testimonial.name}</p>
            <p className="text-xs text-muted">{testimonial.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Testimonials() {
  const { fadeUp, transition, stagger, viewport } = useMotionConfig();

  return (
    <section
      id="testimonials"
      className="noise border-t border-white/10 px-4 py-16 lg:py-[120px] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Client Feedback" title="What Our Clients Say" />

        {/* Mobile / tablet: stacked cards so full text is always visible */}
        <div className="flex flex-col gap-4 lg:hidden">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={viewport}
              transition={{ ...transition, delay: i * stagger }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>

        {/* Desktop: 4-col grid */}
        <div className="hidden gap-4 lg:grid lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={fadeUp.initial}
              whileInView={fadeUp.whileInView}
              viewport={viewport}
              transition={{ ...transition, delay: i * stagger }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
