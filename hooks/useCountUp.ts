"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useCountUp(
  end: number,
  duration = 2000,
  startOnView = false,
  inView = true
) {
  // Show the final value until the counter is allowed to animate
  const [count, setCount] = useState(end);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (startOnView && !inView) return;

    if (prefersReducedMotion) {
      setCount(end);
      return;
    }

    setCount(0);

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, startOnView, inView, prefersReducedMotion]);

  return count;
}
