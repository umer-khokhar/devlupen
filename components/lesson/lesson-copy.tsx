"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function LessonCopy({ markdown, compact = false }: { markdown: string; compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyLesson() {
    try {
      await navigator.clipboard.writeText(markdown);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className={cn("mb-6 border-b border-border pb-6", compact && "mb-0 border-0 pb-0")}>
      <button
        type="button"
        onClick={copyLesson}
        className="inline-flex min-h-9 items-center gap-2 rounded-md text-sm text-text-secondary hover:text-text-primary motion-safe:transition-colors"
      >
        {status === "copied" ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
        {status === "copied" ? "Copied Markdown" : "Copy Markdown"}
      </button>
      <p role="status" className="sr-only">
        {status === "copied" ? "Lesson Markdown copied." : status === "failed" ? "Couldn't copy this lesson. Check clipboard permissions and try again." : ""}
      </p>
      {status === "failed" && (
        <p className="mt-2 text-xs text-text-secondary">Couldn&apos;t copy. Check clipboard permissions and try again.</p>
      )}
    </div>
  );
}
