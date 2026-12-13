import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LANDING_COPY } from "./landing-copy";

export function StartLearningLink({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href={LANDING_COPY.startLearningHref}
      prefetch={false}
      className={cn(
        "inline-flex items-center justify-center rounded-(--radius-pill) bg-(--button-bg) px-4 text-sm font-medium text-(--button-text)",
        compact
          ? "min-h-9 hover:opacity-85 motion-safe:transition-opacity"
          : "min-h-(--control-size) gap-2 hover:underline hover:underline-offset-4",
      )}
    >
      {LANDING_COPY.startLearning}
      {!compact && <ArrowRight size={15} aria-hidden="true" />}
    </Link>
  );
}
