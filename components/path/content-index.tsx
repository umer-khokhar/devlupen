import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import type { LessonMetadata } from "@/lib/validations/lesson";
import { LessonReadingContainer } from "@/components/lesson/lesson-layout";

export function ContentIndex({
  lessons,
}: {
  lessons: { url: string; data: LessonMetadata }[];
}) {
  return (
    <DocsPage slots={{ container: LessonReadingContainer }} tableOfContent={{ enabled: false }} footer={{ enabled: false }}>
      <DocsTitle>Learning Path</DocsTitle>
      <DocsDescription>
        Learn to trace code, test predictions, and explain what happens.
      </DocsDescription>
      <DocsBody>
        <p>
          The curriculum is being built. Sample lessons below are drafts for review,
          not published lessons. The full learning path and progress tracking are coming later.
        </p>
        <h2>Sample lessons</h2>
        {lessons.length === 0 ? (
          <p>No sample lessons are available yet.</p>
        ) : (
          <ul className="not-prose m-0 list-none p-0">
            {lessons.map(({ url, data }) => (
              <li key={url} className="border-t border-border py-6">
                <span className="text-xs font-medium text-text-muted">
                  {data.status === "draft" ? "Draft · Owner review pending" : "Published"}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-text-primary">{data.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{data.description}</p>
                <Link
                  href={url}
                  className="mt-4 inline-flex min-h-9 items-center gap-2 text-sm font-medium text-accent-text hover:underline"
                >
                  {data.status === "draft" ? "Open sample lesson" : "Start lesson"}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </DocsBody>
    </DocsPage>
  );
}
