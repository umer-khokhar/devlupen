"use client";

import { inView, useAnimate, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { LANDING_MOTION } from "./landing-motion";
import type { MotionRevealProps } from "./motion-reveal.types";

export function useRevealAnimation(step: MotionRevealProps["step"] = 0) {
  const [, animate] = useAnimate();
  const scope = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const revealed = useRef(false);
  const finish = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const element = scope.current;
    if (!element || revealed.current) return;
    const shouldReduce = reduceMotion ?? window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (shouldReduce || element.contains(document.activeElement)) {
      revealed.current = true;
      return;
    }

    // Prepare only after hydration: without JavaScript, server HTML stays visible.
    const originalOpacity = element.style.opacity;
    const originalTransform = element.style.transform;
    element.style.opacity = "0";
    element.style.transform = LANDING_MOTION.entranceOffset;
    element.dataset.motionState = "pending";

    let complete = () => {};
    const settle = () => {
      element.style.opacity = "1";
      element.style.transform = LANDING_MOTION.restingTransform;
      element.dataset.motionState = "revealed";
    };
    finish.current = () => {
      revealed.current = true;
      complete();
      settle();
    };

    const stop = inView(element, () => {
      if (revealed.current) return;
      revealed.current = true;
      element.dataset.motionState = "running";
      const controls = animate(element, {
        opacity: 1,
        transform: LANDING_MOTION.restingTransform,
      }, {
        duration: LANDING_MOTION.entranceDuration,
        delay: LANDING_MOTION.stagger[step],
        ease: LANDING_MOTION.easeOut,
        onComplete: settle,
      });
      complete = () => controls.complete();
    }, LANDING_MOTION.viewport);

    return () => {
      stop();
      complete();
      element.style.opacity = originalOpacity;
      element.style.transform = originalTransform;
      delete element.dataset.motionState;
      finish.current = () => {};
    };
  }, [animate, reduceMotion, scope, step]);

  return { scope, finish: () => finish.current() };
}
