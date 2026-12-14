import { LEARNING_LOOP_COPY } from "./learning-loop-copy";
import { LearningLoopDiagram } from "./learning-loop-diagram";
import { LearningLoopCards } from "./learning-loop-cards";
import { MotionReveal } from "../shared/motion-reveal";

export function EngineeringLoopSection() {
  return (
    <section aria-labelledby="engineering-loop-heading" className="mx-auto max-w-(--content-width) px-(--gutter) pb-(--section-space)">
      <MotionReveal><h2 id="engineering-loop-heading" className="mx-auto max-w-lg text-center text-(length:--editorial-title) leading-tight font-semibold tracking-tight [font-family:var(--heading-font)]">{LEARNING_LOOP_COPY.heading}</h2></MotionReveal>
      <LearningLoopDiagram />
      <LearningLoopCards />
    </section>
  );
}
