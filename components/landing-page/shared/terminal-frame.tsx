import type { TerminalFrameProps } from "./terminal-frame.types";

// Adapted from Magic UI Terminal: keep the window chrome, not the animated
// command sequence, so the preview can contain accessible, static lesson UI.
export function TerminalFrame({ children, title }: TerminalFrameProps) {
  return (
    <div className="relative rounded-(--radius-card) border border-(--line) bg-(--surface-2) px-2 pb-2 min-[900px]:px-3 min-[900px]:pb-3">
      <div className="flex min-h-16 items-center justify-between gap-2 px-2 pt-3 min-[900px]:min-h-18 min-[900px]:px-3 min-[900px]:pt-2">
        <div aria-hidden="true" className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-(--line-strong)" />
          <span className="size-3 rounded-full bg-(--line-strong)" />
          <span className="size-3 rounded-full bg-(--line-strong)" />
        </div>
        {title}
      </div>
      {children}
    </div>
  );
}
