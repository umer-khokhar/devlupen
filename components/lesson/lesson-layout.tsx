"use client";

import type { ComponentProps, ReactNode } from "react";
import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Moon, PanelLeft, Sun } from "lucide-react";
import { DocsLayout, type DocsLayoutProps } from "fumadocs-ui/layouts/docs";
import { SidebarTrigger } from "fumadocs-ui/layouts/docs/slots/sidebar";
import { useTheme } from "fumadocs-ui/provider/base";
import { useTreePath } from "fumadocs-ui/contexts/tree";
import {
  FullSearchTrigger,
  SearchTrigger,
  type FullSearchTriggerProps,
} from "fumadocs-ui/layouts/shared/slots/search-trigger";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

function LessonSearchTrigger({ className, ...props }: FullSearchTriggerProps) {
  return (
    <FullSearchTrigger
      {...props}
      aria-label="Search lessons"
      className={cn(
        "h-9 w-full rounded-full border-border bg-surface px-3 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary [&_kbd]:border-0 [&_kbd]:bg-transparent [&_kbd]:px-0.5 [&_kbd]:text-xs",
        className,
      )}
    />
  );
}

function LessonThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <div aria-label="Color theme" role="group" className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-surface p-1">
      {[
        { theme: "light", label: "Light theme", Icon: Sun },
        { theme: "dark", label: "Dark theme", Icon: Moon },
      ].map(({ theme, label, Icon }) => (
        <button
          key={theme}
          type="button"
          aria-label={label}
          aria-pressed={mounted && resolvedTheme === theme}
          onClick={() => setTheme(theme)}
          className="grid size-9 place-items-center rounded-full text-text-secondary hover:text-text-primary aria-pressed:bg-surface-secondary aria-pressed:text-text-primary motion-safe:transition-colors"
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      ))}
    </div>
  );
}

function LessonHeader() {
  const path = useTreePath();
  const topic = path.at(-2)?.name;

  return (
    <header className="sticky top-0 z-40 flex h-14 min-w-0 items-center justify-between gap-4 bg-(--lesson-shell) px-4 [grid-area:header]">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger className="grid size-9 shrink-0 place-items-center rounded-md text-text-secondary hover:bg-surface-secondary md:hidden">
          <PanelLeft aria-hidden="true" className="size-4" />
          <span className="sr-only">Lessons</span>
        </SidebarTrigger>
        <Link href="/" aria-label="Devlupen home" className="inline-flex min-h-9 shrink-0 items-center rounded-md">
          <Image src="/logo-light.svg" alt="Devlupen" width={941} height={211} className="h-auto w-32 [display:var(--lesson-logo-light)]" />
          <Image src="/logo-dark.svg" alt="Devlupen" width={941} height={211} className="h-auto w-32 [display:var(--lesson-logo-dark)]" />
        </Link>
        <span aria-hidden="true" className="hidden text-border-strong sm:block">/</span>
        <Link href="/learn" className="hidden shrink-0 rounded-md text-sm font-medium text-text-primary sm:block">
          Learning Path
        </Link>
        {topic && (
          <>
            <span aria-hidden="true" className="hidden text-border-strong lg:block">/</span>
            <span className="hidden truncate font-mono text-sm text-text-secondary lg:block">{topic}</span>
          </>
        )}
      </div>
      <LessonThemeSwitch />
    </header>
  );
}

function LessonLayoutFrame({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      id="nd-docs-layout"
      className={cn(
        "grid min-h-dvh min-w-0 grid-cols-(--lesson-grid-columns) grid-rows-(--lesson-grid-rows) bg-(--lesson-shell) [grid-template-areas:var(--lesson-grid-areas)]",
        "[--fd-docs-height:100dvh] [--fd-docs-row-1:var(--lesson-header-height)] [--fd-docs-row-2:var(--lesson-header-height)] [--fd-docs-row-3:var(--lesson-header-height)] [--fd-header-height:var(--lesson-header-height)] [--fd-sidebar-width:var(--lesson-sidebar-width)] [--fd-toc-width:0px]",
        "md:grid-cols-(--lesson-grid-columns-desktop) md:pr-3 md:[grid-template-areas:var(--lesson-grid-areas-desktop)] xl:grid-cols-(--lesson-grid-columns-wide) xl:[--fd-toc-width:var(--lesson-rail-width)]",
        "[&_[data-sidebar-placeholder]]:border-0 [&_#nd-sidebar]:border-0 [&_#nd-sidebar]:bg-transparent [&_#nd-sidebar>div:first-child>div:first-child]:hidden",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden rounded-t-xl border border-border bg-surface [grid-column:2/-1] [grid-row:2/-1] md:block"
      />
      {children}
    </div>
  );
}

// Keep Fumadocs' tree, active items, drawer, keyboard behavior, and TOC context.
export function LessonLayout({ tree, children }: { tree: DocsLayoutProps["tree"]; children: ReactNode }) {
  return (
    <DocsLayout
      tree={tree}
      slots={{
        header: LessonHeader,
        container: LessonLayoutFrame,
        navTitle: () => null,
        searchTrigger: { full: LessonSearchTrigger, sm: SearchTrigger },
      }}
      themeSwitch={{ enabled: false }}
      sidebar={{
        collapsible: false,
        defaultOpenLevel: 2,
        banner: <div className="md:hidden"><LessonSearchTrigger /></div>,
      }}
      links={[
        { text: "Learning Path", url: "/learn" },
        { text: "About", url: "/#about" },
      ]}
      tabs={false}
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
