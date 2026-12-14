import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { StartLearningLink } from "../shared/start-learning-link";
import { MotionReveal } from "../shared/motion-reveal";
import { MODULES_HREF } from "../shared/landing-copy";
import { FINAL_CTA_COPY, FINAL_CTA_ARTWORK } from "./final-cta-copy";

export function FinalCtaSection() {
  const copy = FINAL_CTA_COPY;
  return (
    <section id="start-learning" aria-labelledby="final-cta-heading" className="mx-auto max-w-(--content-width) px-(--gutter) pb-(--section-space)">
      <div className="relative isolate overflow-hidden rounded-(--radius-card) border border-(--line) bg-(--surface-2) px-6 py-12 min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1fr)_16rem] min-[900px]:items-center min-[900px]:gap-8 min-[900px]:p-16">
        <MotionReveal className="relative z-1">
          <p className="mb-4 text-sm font-medium text-(--accent-text)">{copy.label}</p>
          <h2 id="final-cta-heading" className="max-w-sm text-(length:--editorial-title) leading-tight font-semibold tracking-tight [font-family:var(--heading-font)]">{copy.heading}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-(--muted)">{copy.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3"><StartLearningLink /><Link href={MODULES_HREF} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-(--muted) hover:text-(--text)">{copy.pathAction}<ArrowRight aria-hidden="true" size={15}/></Link></div>
        </MotionReveal>
        <Image {...FINAL_CTA_ARTWORK} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none hidden h-auto w-full select-none min-[900px]:block" />
      </div>
    </section>
  );
}
