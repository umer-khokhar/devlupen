import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MODULES_COPY } from "./modules";
import type { ModuleTopicRowProps } from "./modules.types";

export function ModuleTopicRow({ topic, number }: ModuleTopicRowProps) {
  return (
    <li className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-2 py-2.5">
      <span className="pt-0.5 text-xs leading-relaxed font-normal text-(--muted) tabular-nums [font-family:var(--mono-font)]" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      {topic.status === "live" ? (
        <Link className="flex min-h-(--control-size) min-w-0 items-center justify-between gap-2 rounded-sm bg-(--surface-2) text-sm leading-normal wrap-anywhere hover:text-(--accent-text) hover:underline hover:underline-offset-4" href={topic.href}>
          <span>{topic.title}</span>
          <ArrowUpRight className="shrink-0" size={16} aria-hidden="true" />
        </Link>
      ) : (
        <div className="grid min-w-0 gap-1 text-sm leading-normal wrap-anywhere min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:items-baseline min-[900px]:gap-x-3">
          <span>{topic.title}</span>
          <span className="w-fit text-xs leading-relaxed whitespace-nowrap text-(--muted)">{MODULES_COPY.comingSoon}</span>
        </div>
      )}
    </li>
  );
}
