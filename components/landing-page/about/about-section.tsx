import { ABOUT_ID } from "../shared/landing-copy";
import { ABOUT_COPY } from "./about-copy";

export function AboutSection() {
  return (
    <section
      id={ABOUT_ID}
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-(--content-width) scroll-mt-6 px-(--gutter) pt-6 pb-(--section-space) min-[900px]:pt-12"
    >
      <div className="mx-auto max-w-prose">
        <h2
          id="about-heading"
          className="text-(length:--editorial-title) leading-tight font-semibold tracking-tight text-balance [font-family:var(--heading-font)]"
        >
          {ABOUT_COPY.heading}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-pretty text-(--muted) min-[900px]:text-lg">
          {ABOUT_COPY.body}
        </p>
        <p className="mt-5 text-sm font-medium">{ABOUT_COPY.author}</p>
      </div>
    </section>
  );
}
