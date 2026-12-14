import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialLabel } from "../shared/editorial-label";
import { MotionReveal } from "../shared/motion-reveal";
import { MODULES_ID } from "../shared/landing-copy";
import { LEARNING_PATH, MODULES_COPY, LEARNING_MODULES } from "./modules";
import { ModuleTopicRow } from "./module-topic-row";

export function ModulesSection() {
  const copy = MODULES_COPY;
  return (
    <section id={MODULES_ID} aria-labelledby="modules-heading" className="border-y border-(--line) bg-(--surface-2)">
      <div className="mx-auto grid max-w-(--content-width) gap-12 px-(--gutter) py-(--section-space) min-[900px]:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] min-[900px]:gap-(--feature-gap)">
        <MotionReveal>
          <EditorialLabel label={copy.label} />
          <h2 id="modules-heading" className="max-w-xs text-(length:--editorial-title) leading-tight font-semibold tracking-tight [font-family:var(--heading-font)]">{copy.heading}</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-(--muted)">{copy.pathIntro}</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-(--muted)">{copy.pathNote}</p>
        </MotionReveal>
        <div className="min-w-0">
          <ol className="grid">
            {LEARNING_PATH.map(stage => (
              <li key={stage.number} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 pb-10 last:pb-0 before:absolute before:top-10 before:bottom-0 before:left-5 before:border-l before:border-dashed before:border-(--line) last:before:hidden min-[900px]:gap-x-6">
                <span aria-hidden="true" className="relative z-1 grid size-10 place-items-center rounded-full border border-(--line) bg-(--surface) text-xs font-medium text-(--text) [font-family:var(--mono-font)]">{stage.number}</span>
                <div className="min-w-0 pt-1">
                  <MotionReveal>
                    <span className="text-xs text-(--muted)">{stage.status}</span>
                    <h3 className="mt-2 text-xl leading-snug font-medium tracking-tight [font-family:var(--heading-font)]">{stage.title}</h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-(--muted)">{stage.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-(--muted)">{stage.topics.map(topic => <li key={topic} className="border-b border-(--line) pb-1">{topic}</li>)}</ul>
                    {stage.href && <Link href={stage.href} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-(--accent-text) hover:underline">{copy.previewAction}<ArrowRight size={16} aria-hidden="true" /></Link>}
                  </MotionReveal>
                </div>
              </li>
            ))}
          </ol>
          <details className="group mt-8 border-t border-(--line)">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-medium hover:text-(--accent-text)">{copy.catalogLabel}<span aria-hidden="true" className="group-open:rotate-45">+</span></summary>
            <div className="grid gap-8 pb-5">{LEARNING_MODULES.map(module => <div key={module.number}><h3 className="mb-3 text-lg font-medium [font-family:var(--heading-font)]">{module.title}</h3><ol>{module.topics.map((topic,index) => <ModuleTopicRow key={topic.title} topic={topic} number={index+1} />)}</ol></div>)}</div>
          </details>
        </div>
      </div>
    </section>
  );
}
