<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Application Building Context

Start with the files the user names and the code or content directly involved. Before implementing or making an architectural decision, read the applicable files below in order. Read only the sections needed for the task and skip unrelated files.

1. `context/project-overview.md` — read for product scope, requirements, or curriculum direction.
2. `context/architecture.md` — read for system structure, module boundaries, routing, data, or persistence.
3. `context/ui-rules.md` and `context/ui-tokens.md` — read for UI design, styling, accessibility, or visual review. Read `context/ui-registry.md` when choosing or adding components.
4. `context/code-standards.md` — read the relevant conventions for implementation, bug fixes, refactors, or lesson and exercise content.
5. `context/build-plan.md` — read for feature planning, implementation order, or build scope.
6. `context/progress-tracker.md` — read when resuming project work or checking the current phase, open questions, or next steps.

For narrow documentation edits or read-only questions, read only the files needed to verify the answer. Load installed skills only when they match the task.

Update `context/progress-tracker.md` after meaningful implementation changes that affect project status, open questions, or next steps. Skip tracker updates for read-only work, typo fixes, and instruction-only edits that do not affect project status.

If implementation changes the architecture, scope, or standards documented in the context files, update the relevant file before continuing.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
