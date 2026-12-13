import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { EditorialLabel } from "../shared/editorial-label";
import { LANDING_COPY, MODULES_HREF } from "../shared/landing-copy";
import { StartLearningLink } from "../shared/start-learning-link";
import { MotionReveal } from "../shared/motion-reveal";
import { HERO_COPY } from "./hero-copy";
import { TypingAnimation } from "./typing-animation";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex w-full max-w-(--content-width) flex-col items-center px-(--gutter) pt-16 pb-9 text-center min-[900px]:pt-24 min-[900px]:pb-10"
    >
      <MotionReveal><EditorialLabel label={HERO_COPY.audience} /></MotionReveal>
      <h1
        id="hero-heading"
        className="text-[clamp(2.35rem,5.5vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] [font-family:var(--heading-font)]"
      >
        <MotionReveal as="span" step={1} className="block text-balance">{HERO_COPY.headline}</MotionReveal>{" "}
        <TypingAnimation className="block font-accent font-medium text-balance text-(--accent-text)">{HERO_COPY.accentHeadline}</TypingAnimation>
      </h1>
      <MotionReveal step={3} className="mt-8 max-w-[58ch]">
        <p className="text-base leading-relaxed text-pretty text-(--muted) min-[900px]:text-lg">
          {LANDING_COPY.description}
        </p>
      </MotionReveal>
      <MotionReveal step={4} className="mt-7 flex flex-wrap justify-center gap-2.5 min-[900px]:mt-8">
        <StartLearningLink />
        <Link
          href={MODULES_HREF}
          className="inline-flex min-h-(--control-size) items-center justify-center gap-2 rounded-(--radius-pill) border border-(--line) px-4 text-sm font-medium text-(--text) hover:bg-(--surface-2)"
        >
          {HERO_COPY.modulesAction}
          <ArrowDown size={15} aria-hidden="true" />
        </Link>
      </MotionReveal>
    </section>
  );
}
