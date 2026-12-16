import type { ReactNode } from "react";
import type { TOCItemType } from "fumadocs-core/toc";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/spacious/page";
import type { LessonMetadata } from "@/lib/validations/lesson";
import { LessonReadingContainer } from "./lesson-layout";
import { LessonCopy } from "./lesson-copy";

export function LessonDocument({
  metadata,
  toc,
  children,
  markdown,
}: {
  metadata: LessonMetadata;
  toc: TOCItemType[];
  children: ReactNode;
  markdown: string;
}) {
  return (
    <DocsPage
      toc={[{ title: "What you'll be able to do", url: "#lesson-outcomes", depth: 2 }, ...toc]}
      full={metadata.full}
      slots={{ container: LessonReadingContainer }}
      tableOfContent={{
        header: <LessonCopy markdown={markdown} />,
        list: { thumbBox: false },
        container: { className: "bg-transparent pt-16 pr-5 pl-4 [--color-fd-primary:var(--lesson-text-primary)]" },
      }}
      tableOfContentPopover={{ header: <LessonCopy markdown={markdown} /> }}
    >
      <div className="xl:hidden">
        <LessonCopy markdown={markdown} compact />
      </div>
      {metadata.status === "draft" && (
        <p className="text-xs font-medium text-text-muted">
          Draft sample · Owner review pending
        </p>
      )}
      <DocsTitle className="text-3xl tracking-tight lg:text-4xl">{metadata.title}</DocsTitle>
      <DocsDescription className="mb-2 text-lg leading-relaxed lg:text-xl">{metadata.description}</DocsDescription>
      <DocsBody className="max-w-none [&>section:first-child>h2]:mt-6">
        <section aria-labelledby="lesson-outcomes">
          <h2 id="lesson-outcomes">What you&apos;ll be able to do</h2>
          <ul>
            {metadata.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
        </section>
        {children}
      </DocsBody>
    </DocsPage>
  );
}
