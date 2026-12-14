import { ArrowRight, ChevronUp, Repeat2 } from "lucide-react";
import { LEARNING_LOOP_COPY } from "./learning-loop-copy";
import { LearningLoopOrbit } from "./learning-loop-orbit";
import { LoopRoute } from "./loop-route";

export function LearningLoopDiagram() {
  return (
    <div className="mx-auto mt-8 max-w-5xl p-4 sm:p-10 min-[900px]:py-5">
      <div className="relative mx-auto max-w-lg pe-(--loop-route) [--loop-gap:1.75rem] [--loop-route:2rem] min-[900px]:min-h-92 min-[900px]:max-w-none min-[900px]:pe-0 min-[900px]:[--orbit-block:18%] min-[900px]:[--orbit-inline:14%]">
        <LearningLoopOrbit />
        <LoopRoute />
        <ol role="list" className="grid grid-rows-4 gap-(--loop-gap) min-[900px]:block">
          {LEARNING_LOOP_COPY.steps.map(({ number, label, icon: Icon }, index) => (
            <li
              key={number}
              className="relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-(--radius-small) border border-(--line) bg-(--surface) p-3 min-[900px]:absolute min-[900px]:z-1 min-[900px]:w-(--loop-node-width) min-[900px]:-translate-1/2 min-[900px]:gap-2 min-[900px]:nth-1:top-(--orbit-block) min-[900px]:nth-1:left-1/2 min-[900px]:nth-2:top-1/2 min-[900px]:nth-2:left-[calc(100%-var(--orbit-inline))] min-[900px]:nth-3:top-[calc(100%-var(--orbit-block))] min-[900px]:nth-3:left-1/2 min-[900px]:nth-4:top-1/2 min-[900px]:nth-4:left-(--orbit-inline)"
            >
              <span className="col-start-3 row-start-1 text-xs/none font-medium text-(--accent-text) [font-family:var(--mono-font)]" aria-hidden="true">
                {number}
              </span>
              <span className="col-start-1 row-start-1 grid size-10 place-items-center rounded-(--radius-small) bg-(--accent-tint) text-(--accent-text)" aria-hidden="true">
                <Icon size={20} />
              </span>
              <span className="col-start-2 row-start-1 text-base leading-tight font-medium [font-family:var(--heading-font)]">
                {label}
              </span>
              {index < LEARNING_LOOP_COPY.steps.length - 1 && (
                <ArrowRight className="absolute top-[calc(100%+var(--loop-gap)/2)] left-1/2 -translate-1/2 rotate-90 text-(--accent-text) min-[900px]:hidden" size={17} aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
        <p className="sr-only">{LEARNING_LOOP_COPY.repeat}</p>
        <div className="absolute end-1.5 inset-y-[calc((100%-3*var(--loop-gap))/8)] w-[calc(var(--loop-route)-0.375rem)] rounded-e-(--radius-small) border border-s-0 border-dotted border-(--accent-text) min-[900px]:hidden" aria-hidden="true">
          <ChevronUp className="absolute -top-px left-0 -translate-x-1/4 -translate-y-1/2 -rotate-90 text-(--accent-text)" size={16} />
          <span className="absolute top-1/2 -right-px grid size-6.5 translate-x-1/2 -translate-y-1/2 place-items-center rounded-(--radius-pill) border border-(--line) bg-(--surface) text-(--accent-text)">
            <Repeat2 size={16} />
          </span>
        </div>
      </div>
    </div>
  );
}
