"use client";

import type { ComponentProps, ReactNode } from "react";
import { DocsLayout, type DocsLayoutProps } from "fumadocs-ui/layouts/spacious";

import { cn } from "@/lib/utils";

const subscribe = () => () => {};



// Keep Fumadocs' tree, active items, drawer, keyboard behavior, and TOC context.
export function LessonLayout({ tree, children }: { tree: DocsLayoutProps["tree"]; children: ReactNode }) {
  return (
    <DocsLayout
      tree={tree}

    >
      {children}
    </DocsLayout>
  );
}

export function LessonReadingContainer({ className, children, ...props }: ComponentProps<"article">) {
  return (
    <main className="grid min-w-0 justify-items-center bg-surface [grid-area:main] md:rounded-tl-xl md:bg-transparent">
      <article
        {...props}
        id="nd-page"
        className={cn("flex w-full min-w-0 max-w-(--lesson-reading-width) flex-col gap-4 px-5 py-8 sm:px-8 lg:px-12 lg:py-16", className)}
      >
        {children}
      </article>
    </main>
  );
}
