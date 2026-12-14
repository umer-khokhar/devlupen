import { BookOpen } from "lucide-react";
import { TerminalFrame } from "../shared/terminal-frame";
import { LessonCodePanel } from "./lesson-code-panel";
import { LessonDiagramPanel } from "./lesson-diagram-panel";
import { LessonOverview } from "./lesson-overview";
import { LESSON_PREVIEW_COPY } from "./lesson-preview-copy";
import { LessonQuestion } from "./lesson-question";
import { LessonTabs } from "./lesson-tabs";

export function LessonPreviewFrame() {
  return (
    <TerminalFrame title={
        <span className="rounded-(--radius-pill) bg-(--surface) px-2.5 py-1 text-xs font-medium text-(--muted) [font-family:var(--mono-font)]">
          {LESSON_PREVIEW_COPY.frameLabel}
        </span>
    }>
      <article className="grid min-h-(--preview-body-height) grid-rows-[auto_1fr] overflow-hidden rounded-(--radius-small) border border-(--line) bg-(--surface) text-left min-[900px]:grid-cols-(--preview-columns) min-[900px]:grid-rows-1">
        <div className="min-w-0 border-b border-(--line) bg-(--surface-2) px-4 py-3 min-[900px]:border-r min-[900px]:border-b-0 min-[900px]:p-4">
          <p className="flex items-center gap-2 text-xs font-medium text-(--muted)">
            <BookOpen size={15} aria-hidden="true" className="shrink-0 text-(--accent-text)" />
            {LESSON_PREVIEW_COPY.topicLabel}
          </p>
          <p className="mt-3 hidden rounded-lg border border-(--line) bg-(--surface) px-2.5 py-2 text-xs leading-relaxed font-medium text-(--text) min-[900px]:block">
            {LESSON_PREVIEW_COPY.title}
          </p>
        </div>
        <LessonTabs
          panels={{
            overview: <LessonOverview />,
            diagram: <LessonDiagramPanel />,
            code: <LessonCodePanel />,
            question: <LessonQuestion />,
          }}
        />
      </article>
    </TerminalFrame>
  );
}
