import { LessonPreviewArt } from "./lesson-preview-art";
import { LessonPreviewFrame } from "./lesson-preview-frame";
import { MotionReveal } from "../shared/motion-reveal";

export function LessonPreviewSection() {
  return (
    <section id="lesson-preview" aria-labelledby="lesson-preview-heading" className="overflow-hidden pb-10 min-[900px]:pb-16 min-[900px]:[--preview-body-height:var(--preview-body-height-desktop)]">
      <div className="relative isolate mx-auto w-full max-w-(--content-width) px-(--gutter) pt-8 pb-8 min-[900px]:pt-14 min-[900px]:pb-12">
        <h2 id="lesson-preview-heading" className="sr-only">See how a lesson works</h2>
        <LessonPreviewArt />
        <MotionReveal step={5}><LessonPreviewFrame /></MotionReveal>
      </div>
    </section>
  );
}
