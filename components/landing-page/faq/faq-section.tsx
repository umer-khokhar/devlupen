import { Minus, Plus } from "lucide-react";
import { FAQ_HEADING, FAQ_ITEMS } from "./faq-copy";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-(--content-width) scroll-mt-6 px-(--gutter) pb-(--section-space)"
    >
      <div>
        <h2
          id="faq-heading"
          className="text-center text-(length:--editorial-title) leading-tight font-semibold tracking-tight text-balance [font-family:var(--heading-font)]"
        >
          {FAQ_HEADING}
        </h2>
        <div className="mx-auto mt-8 max-w-2xl">
          {FAQ_ITEMS.map(({ question, answer }) => (
            <details
              key={question}
              className="group border-b border-(--line)"
            >
              <summary className="flex min-h-16 touch-manipulation cursor-pointer list-none items-center justify-between gap-4 py-4 text-base leading-snug font-medium hover:underline [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <Plus
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 bg-(--bg) text-(--muted) group-open:hidden"
                />
                <Minus
                  size={20}
                  aria-hidden="true"
                  className="hidden shrink-0 bg-(--bg) text-(--muted) group-open:block"
                />
              </summary>
              <p className="pb-5 leading-relaxed text-(--muted)">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
