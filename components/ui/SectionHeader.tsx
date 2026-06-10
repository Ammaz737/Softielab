"use client";

import type { ReactNode } from "react";
import { Parallax } from "@/components/Parallax";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
  className?: string;
  speed?: number;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  center = false,
  className,
  speed = 0.35,
}: SectionHeaderProps) {
  return (
    <Parallax speed={speed} className={cn("mb-10 max-w-2xl lg:mb-12", center && "lg:mx-auto", className)}>
      <div className={cn(center && "lg:text-center")}>
        <Eyebrow className={center ? "lg:mx-auto" : undefined}>{eyebrow}</Eyebrow>
        <SectionTitle>{title}</SectionTitle>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg [text-wrap:pretty]">
            {description}
          </p>
        )}
      </div>
    </Parallax>
  );
}
