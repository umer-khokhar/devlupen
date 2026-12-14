import { EditorialLabel } from "../shared/editorial-label";
import { MotionReveal } from "../shared/motion-reveal";
import { AI_ERA_COPY } from "./ai-era-copy";
import { AiReviewExample } from "./ai-review-example";

export function SpecExampleSection() {
  const copy = AI_ERA_COPY;

  return (
    <section
      id="ai-era-development"
      aria-labelledby="ai-era-heading"
      className="mx-auto w-full max-w-(--content-width) scroll-mt-8 px-(--gutter) py-(--section-space)"
    >
      <div className="grid items-center gap-(--feature-gap) min-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div>
          <MotionReveal>
            <EditorialLabel label={copy.label} />
            <h2
              id="ai-era-heading"
              className="max-w-md text-(length:--editorial-title) leading-tight font-semibold tracking-tight text-balance [font-family:var(--heading-font)]"
            >
              {copy.heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-pretty text-(--muted)">{copy.description}</p>
          </MotionReveal>
          <div className="mt-8 grid gap-5">
            {copy.habits.map((habit) => (
              <div key={habit.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1 rounded-(--radius-pill) bg-(--accent)" />
                <div>
                  <h3 className="text-sm leading-normal font-medium [font-family:var(--heading-font)]">{habit.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-(--muted)">{habit.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <AiReviewExample />
      </div>
    </section>
  );
}
