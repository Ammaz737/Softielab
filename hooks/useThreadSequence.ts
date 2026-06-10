"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DRAW_MS = 900;
const HOLD_MS = 3200;
const RESET_MS = 600;

export function useThreadSequence(stepCount: number) {
  const [threadProgress, setThreadProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [descVisible, setDescVisible] = useState(false);
  const genRef = useRef(0);

  const sleep = (ms: number, gen: number) =>
    new Promise<void>((resolve) => {
      setTimeout(() => {
        if (genRef.current === gen) resolve();
      }, ms);
    });

  const jumpToStep = useCallback(
    (index: number) => {
      const gen = ++genRef.current;
      setDescVisible(false);
      setThreadProgress((index + 1) / stepCount);

      setTimeout(() => {
        if (genRef.current !== gen) return;
        setActiveStep(index);
        setDescVisible(true);
      }, DRAW_MS);
    },
    [stepCount]
  );

  useEffect(() => {
    const gen = ++genRef.current;

    async function loop() {
      while (genRef.current === gen) {
        for (let i = 0; i < stepCount; i++) {
          if (genRef.current !== gen) return;

          setDescVisible(false);
          setActiveStep(i);
          setThreadProgress(i / stepCount);
          await sleep(50, gen);
          if (genRef.current !== gen) return;

          setThreadProgress((i + 1) / stepCount);
          await sleep(DRAW_MS, gen);
          if (genRef.current !== gen) return;

          setDescVisible(true);
          await sleep(HOLD_MS, gen);
        }

        if (genRef.current !== gen) return;

        setDescVisible(false);
        setThreadProgress(1);
        await sleep(100, gen);
        setThreadProgress(0);
        await sleep(RESET_MS, gen);
      }
    }

    loop();
    return () => {
      genRef.current++;
    };
  }, [stepCount]);

  return { threadProgress, activeStep, descVisible, jumpToStep };
}
