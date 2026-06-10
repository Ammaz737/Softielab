"use client";

import { useState, useRef, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

export type AnimatedTooltipItem = {
  id: number;
  name: string;
  designation: string;
  image: string;
};

export function AnimatedTooltip({
  items,
  size = "lg",
}: {
  items: AnimatedTooltipItem[];
  size?: "md" | "lg";
}) {
  const avatarSize = size === "lg" ? 96 : 72;
  const avatarClass =
    size === "lg"
      ? "h-20 w-20 sm:h-24 sm:w-24"
      : "h-16 w-16 sm:h-[72px] sm:w-[72px]";
  const overlapClass = size === "lg" ? "-mr-5 sm:-mr-6" : "-mr-4";
  const tooltipTopClass = size === "lg" ? "-top-20 sm:-top-24" : "-top-16";
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const springConfig = { stiffness: 100, damping: 15 };
  const x = useMotionValue(0);
  const animationFrameRef = useRef<number | null>(null);

  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );

  const handleMouseMove = (event: MouseEvent<HTMLImageElement>) => {
    const target = event.currentTarget;
    const offsetX = event.nativeEvent.offsetX;

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      if (!target) return;
      const halfWidth = target.offsetWidth / 2;
      x.set(offsetX - halfWidth);
    });
  };

  return (
    <div className="flex flex-row items-center justify-center">
      {items.map((item) => (
        <div
          className={`group relative ${overlapClass}`}
          key={item.id}
          onMouseEnter={() => setHoveredIndex(item.id)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === item.id && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 10,
                  },
                }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                style={{
                  translateX,
                  rotate,
                  whiteSpace: "nowrap",
                }}
                className={`absolute ${tooltipTopClass} left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-md border border-border bg-foreground px-4 py-2 text-xs shadow-xl`}
              >
                <div className="absolute inset-x-10 -bottom-px z-30 h-px w-[20%] bg-gradient-to-r from-transparent via-primary to-transparent" />
                <div className="absolute -bottom-px left-10 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-accent to-transparent" />
                <div className="relative z-30 text-base font-bold text-background">
                  {item.name}
                </div>
                <div className="text-xs text-background/80">{item.designation}</div>
              </motion.div>
            )}
          </AnimatePresence>
          <Image
            onMouseMove={handleMouseMove}
            height={avatarSize}
            width={avatarSize}
            src={item.image}
            alt={item.name}
            className={`relative !m-0 ${avatarClass} rounded-full border-[3px] border-surface object-cover object-top !p-0 shadow-md transition duration-500 group-hover:z-30 group-hover:scale-105`}
          />
        </div>
      ))}
    </div>
  );
}
