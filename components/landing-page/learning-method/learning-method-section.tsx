import { ArrowRight } from "lucide-react";
import { EditorialLabel } from "../shared/editorial-label";
import { MotionReveal } from "../shared/motion-reveal";
import { LEARNING_METHOD_COPY } from "./learning-method-copy";

export function LearningMethodSection() {
  const copy = LEARNING_METHOD_COPY;
  return (
    <section aria-labelledby="learning-method-heading" className="mx-auto max-w-(--content-width) px-(--gutter) py-(--section-space)">
      <MotionReveal className="grid gap-5 min-[900px]:grid-cols-2 min-[900px]:items-end min-[900px]:gap-(--feature-gap)">
        <div>
          <EditorialLabel label={copy.label} />
          <h2 id="learning-method-heading" className="max-w-sm text-(length:--editorial-title) leading-tight font-semibold tracking-tight [font-family:var(--heading-font)]">{copy.heading}</h2>
        </div>
        <p className="max-w-lg text-lg leading-relaxed text-(--muted)">{copy.description}</p>
      </MotionReveal>
      <ol className="mt-12 grid gap-9 min-[900px]:grid-cols-3 min-[900px]:gap-8">
        {copy.steps.map(({ number, icon: Icon, title, description, from, to, ...step }) => (
          <li key={number} className="min-w-0">
            <MotionReveal>
              <div aria-hidden="true" className="mb-6 flex min-h-32 flex-wrap items-center justify-center gap-2 rounded-(--radius-card) border border-(--line) bg-(--surface-2) px-3 text-xs text-(--muted) [font-family:var(--mono-font)]">
                <span className="rounded-lg border border-(--line) bg-(--surface) px-3 py-2">{from}</span>
                <ArrowRight size={16} className="text-(--accent-text)" />
                <span className="rounded-lg border border-(--line) bg-(--surface) px-3 py-2 font-medium text-(--text)">{to}</span>
                {"end" in step && <><ArrowRight size={16} /><span>{step.end}</span></>}
              </div>
              <h3 className="flex items-start gap-2 text-xl leading-snug font-medium tracking-tight [font-family:var(--heading-font)]"><Icon size={19} aria-hidden="true" className="mt-1 shrink-0 text-(--accent-text)" />{title}</h3>
              <p className="mt-3 leading-relaxed text-(--muted)">{description}</p>
            </MotionReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
