import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { HEADER_COPY } from "./header-copy";

export function NavigationLinks() {
  return (
    <nav aria-label={HEADER_COPY.navigation}>
      <ul className="divide-y divide-(--line) border-y border-(--line)">
        {HEADER_COPY.links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              prefetch={false}
              className="flex min-h-12 items-center justify-between gap-3 rounded-md px-2 text-sm font-medium hover:bg-(--surface-2) motion-safe:transition-colors"
            >
              {label}
              <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-(--muted)" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
