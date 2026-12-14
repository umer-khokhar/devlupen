"use client";

import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { LEARNING_LOOP_COPY } from "./learning-loop-copy";
import { usePrefersReducedMotion } from "../shared/use-prefers-reduced-motion";

// Magic UI Animated Beam pattern adapted to the existing closed orbit.
export function LoopRoute() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reduceMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div ref={ref} data-loop-running={inView && reduceMotion === false && !paused} className="group/loop pointer-events-none absolute inset-0 hidden [--loop-edge:color-mix(in_srgb,var(--accent)_45%,var(--line))] min-[900px]:block">
      <svg aria-hidden="true" className="absolute inset-x-(--orbit-inline) inset-y-(--orbit-block) h-[calc(100%-2*var(--orbit-block))] w-[calc(100%-2*var(--orbit-inline))] overflow-visible fill-none">
        <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="118" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="1 4" className="stroke-(--loop-edge)" />
        <rect data-loop-tracer x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="118" pathLength="1" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 0.9" className="animate-loop-tracer stroke-(--accent) [animation-play-state:paused] group-data-[loop-running=true]/loop:[animation-play-state:running] motion-reduce:hidden motion-reduce:animate-none" />
      </svg>
      {reduceMotion === false && (
        <button type="button" onClick={() => setPaused(value => !value)} className="pointer-events-auto absolute right-0 bottom-0 min-h-8 cursor-pointer rounded-full border border-(--line) bg-(--surface) px-3 text-xs text-(--muted) hover:text-(--text) hover:underline">
          {paused ? LEARNING_LOOP_COPY.resume : LEARNING_LOOP_COPY.pause}
        </button>
      )}
    </div>
  );
}
