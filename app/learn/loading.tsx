import { LessonReadingContainer } from "@/components/lesson/lesson-layout";

export default function Loading() {
  return (
    <LessonReadingContainer role="status">
      <p className="text-sm text-text-muted">Loading lesson…</p>
      <div aria-hidden="true" className="mt-2 h-8 w-3/4 rounded-md bg-surface-secondary" />
      <div aria-hidden="true" className="h-80 rounded-xl bg-surface-secondary" />
    </LessonReadingContainer>
  );
}
