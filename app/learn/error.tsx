"use client";

import { useEffect } from "react";
import { LessonReadingContainer } from "@/components/lesson/lesson-layout";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("Curriculum route failed", error);
  }, [error]);

  return (
    <LessonReadingContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-text-primary">Couldn&apos;t load this lesson</h1>
      <p className="text-text-secondary">Check your connection and try again.</p>
      <button
        type="button"
        onClick={retry}
        className="mt-2 h-9 w-fit rounded-md bg-button px-4 text-sm font-medium text-button-foreground"
      >
        Try again
      </button>
    </LessonReadingContainer>
  );
}
