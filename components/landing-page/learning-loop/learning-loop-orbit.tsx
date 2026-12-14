import { ChevronRight, Repeat2 } from "lucide-react";
import { ORBIT_ARROW_CLASSES } from "./learning-loop-classes";

export function LearningLoopOrbit() {
  return (
    <div className="absolute inset-0 hidden place-items-center [--loop-edge:color-mix(in_srgb,var(--accent)_32%,var(--line))] min-[900px]:grid" aria-hidden="true">
      <span className={ORBIT_ARROW_CLASSES}><ChevronRight size={15} /></span>
      <span className={ORBIT_ARROW_CLASSES}><ChevronRight size={15} /></span>
      <span className={ORBIT_ARROW_CLASSES}><ChevronRight size={15} /></span>
      <span className={ORBIT_ARROW_CLASSES}><ChevronRight size={15} /></span>

      <div className="relative grid aspect-square w-42 place-items-center">
        <svg viewBox="0 0 180 180" fill="none" className="absolute inset-0 w-full text-(--loop-edge)">
          <circle cx="90" cy="90" r="86" stroke="currentColor" strokeDasharray="2 6" />
          <circle cx="90" cy="90" r="71" stroke="currentColor" />
          <path d="M90 4v15m0 142v15M4 90h15m142 0h15" stroke="currentColor" />
          <circle cx="140" cy="40" r="3" fill="currentColor" />
          <circle cx="40" cy="140" r="3" fill="currentColor" />
        </svg>
        <span className="relative isolate grid aspect-square w-20 place-items-center text-(--accent-text) before:absolute before:inset-0 before:-z-1 before:translate-y-1.5 before:-rotate-15 before:rounded-xl before:border before:border-(--loop-edge) before:bg-(--surface-2) after:absolute after:inset-0 after:-z-1 after:rotate-12 after:rounded-xl after:border after:border-(--loop-edge) after:bg-(--surface)">
          <Repeat2 size={42} strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}
