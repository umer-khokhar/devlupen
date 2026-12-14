import { EditorialLabel } from "../shared/editorial-label";
import { MotionReveal } from "../shared/motion-reveal";
import { LEARNING_OUTCOMES_COPY } from "./learning-outcomes-copy";
import { LearningOutcomesShowcase } from "./learning-outcomes-showcase";

export function LearningOutcomesSection() {
  return (
    <section
      id="what-youll-learn"
      aria-labelledby="learning-outcomes-heading"
      className="mx-auto w-full max-w-(--content-width) px-(--gutter) pt-10 pb-14 min-[900px]:pt-16 min-[900px]:pb-24"
    >
      <MotionReveal className="text-center">
        <EditorialLabel label={LEARNING_OUTCOMES_COPY.label} />
        <h2
          id="learning-outcomes-heading"
          className="mx-auto max-w-lg text-(length:--editorial-title) leading-tight font-semibold tracking-tight text-balance [font-family:var(--heading-font)]"
        >
          {LEARNING_OUTCOMES_COPY.heading}
        </h2>
      </MotionReveal>
      <LearningOutcomesShowcase />
    </section>
  );
}
