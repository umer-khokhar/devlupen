# Code Standards

## General

- Keep modules small and single-purpose; do not mix unrelated concerns
- Fix root causes, do not layer workarounds
- Prose lives in MDX, structured data in typed data files, behavior in components — never mix them
- Components are generic and data-driven: a new exercise or visualization costs data, not a new component
- Do not add behavior that is not defined in the context files
- Do not build features out of order; `context/build-plan.md` decides the current scope
- Do not install a package unless the user approves it or it is already installed
- Do not add a backend, database, auth, or global state library unless a context file requires it
- Use the language already in the repo; do not migrate or mix
- If a requirement is unclear, stop and resolve it before writing code
- Write code that is easy to delete, not just easy to extend

## Approved Libraries

Next.js 16 (App Router), React, Tailwind CSS v4, shadcn/ui, Magic UI, Fumadocs, Sandpack, React Flow (`@xyflow/react`), Mermaid, Zod, motion. Tests: Vitest, Playwright. Anything else needs approval.

Which tool for which job:
- Static diagram in lesson prose → Mermaid
- Step-by-step relationship visual (variables → objects) → React Flow via the step player
- Stack or memory visual (call stack, scope) → simple custom component via the step player
- Connect-the-nodes exercise → React Flow
- Editable runnable code → Sandpack; read-only code → Fumadocs code block through the shared MDX components map
- Landing page polish → Magic UI, never inside lessons

## Next.js

- Default to server components; add use client only when browser interactivity requires it
- Lesson pages, path overview, and layouts are server components; playground, step player, and exercises are small client leaf components
- Dynamically import Sandpack, React Flow, and Mermaid with a fixed-size placeholder to avoid layout shift
- Use next/image for every image with explicit width and height, or fill with a relative parent
- Use next/link for internal navigation, never bare anchor tags
- Use loading.jsx and error.jsx in route segments that load content
- Use useMemo and useCallback only for an identified performance problem
- Lesson routes are statically generated from content
- Use proxy.js instead of middleware.js (Next.js v16), and only if a real need exists

## Styling

- Tailwind utility classes only; no inline styles or external CSS files
- Never hardcode colors; use the homepage's scoped tokens or the lesson aliases documented in `ui-tokens.md`
- Never override shadcn/ui directly; wrap and extend it
- Never edit `components/ui/*` or `components/magic/*` unless explicitly asked
- Use a shadcn component if one exists before building custom UI
- Do not mix Tailwind color primitives with semantic tokens in one component
- Mobile-first; use cn() for long className strings
- No arbitrary values like w-[437px]; add a token to `app/globals.css` first
- No tailwind.config.ts (Tailwind v4); custom styles and utilities go in globals.css
- Follow `ui-tokens.md`, `ui-rules.md`, and `ui-registry.md`
- Foundation lessons support light and dark. Use shared semantic overrides instead of component-level `dark:` variants, and verify new lesson UI in both themes
- Respect prefers-reduced-motion for all animation
- Map Fumadocs UI to the lesson semantic tokens rather than adding a separate palette

## Content and Fumadocs

- Lessons are MDX with frontmatter in `content/lessons/`. Reusing Fumadocs for the English-only `/learn` curriculum is approved; keep the localized starter separate
- Never edit generated Fumadocs output (such as `.source`)
- Required frontmatter: title, description, order, outcomes (2-3); add lastVerified for tool-specific pages
- Navigation order comes from frontmatter and meta files, never hardcoded
- MDX holds prose and component tags only: no logic, inline data, or inline styles
- Embed interactive pieces by id: `<Playground id />`, `<Visualization id />`, `<Exercise id />`
- Register MDX components in one shared components map
- Verify every JavaScript behavior claim by running it; AI-drafted prose needs owner review

## Diagrams (Mermaid)

- Static diagrams only, never step-by-step interaction
- Use one shared `<Mermaid>` component or fenced blocks; client-only and lazy-loaded
- Keep diagrams small (about 10 nodes); use theme variables
- Always pair a diagram with a text explanation

## Lesson Components

- Exercise and visualization components take data props only, never hardcoded content
- Core set: Playground, StepPlayer, McqExercise, PredictOutputExercise, ConnectNodesExercise, ReviewCodeExercise, Feedback, HintLadder
- All exercises share Feedback and HintLadder
- Exercise state stays local; completion goes through the progress interface only
- Add a new exercise type only when a lesson outcome needs it
- Every interactive component works by keyboard, with visible focus and labeled controls

## Visualizations and Playground

- Visualizations are authored data `{ id, renderer, steps[] }`; no code-to-diagram generation
- One StepPlayer owns prev/next, step counter, narration, optional play/pause; renderers only render the current step
- Each step has narration and highlights the active node, edge, frame, or line
- React Flow: define nodes/edges outside components, disable unneeded pan/zoom/drag, memoize node types, import styles once
- One reusable Playground configured by data; always provide Run, Reset, and visible output
- Sandpack: JavaScript only, minimal template, no terminal; never run learner code outside the sandbox

## Exercises and Validation

- Every exercise has: id, type, outcome, prompt, answer data, hint ladder, explanation
- Feedback explains why and addresses the misconception; never just "incorrect"
- Answer-checking lives in pure functions in `lib/exercises/` so it is unit-testable
- Zod schemas live in `lib/validations/` for frontmatter, exercises, visualizations, playground configs, and progress
- Derive types with z.infer; do not hand-write duplicate types
- Validate content at build time or in a test: broken ids, wrong correct-answer index, or missing explanations must fail early
- MDX references components by id; `data/index.ts` registers each lesson's data by MDX file name. The content test must fail on an unknown id, duplicate id, invalid entry, or exercise outcome the lesson does not declare
- Keep schemas minimal; no universal content engine

## Progress and Storage

- Progress lives in localStorage behind `lib/progress/` (getProgress, markComplete, reset)
- Components never touch localStorage directly
- Treat storage as untrusted: validate it and fall back to empty progress when missing or corrupt
- Read storage only on the client after mount to avoid hydration mismatches
- Version the storage key; store lesson ids and completion only
- Swapping in a database later must change only the progress module

## Errors, Accessibility, Testing

- Log errors with context; never log sensitive data; user-facing errors are simple and readable
- Wrap interactive lesson components in error boundaries; show a clear fallback for invalid lesson data
- Semantic HTML first; ARIA only when needed
- Connect-the-nodes needs a click-to-pair alternative to dragging
- Never rely on color alone for correct/incorrect; give diagrams text alternatives
- Vitest for exercise logic, schemas, and the progress module; a test that every lesson's referenced ids exist
- Playwright smoke test: open path, open lesson, answer exercise, mark complete, progress persists
- A feature is done only when it works in a real lesson and its logic is tested

## File Organization

- `app/` — routes, pages, layouts; the existing homepage stays in place. Curriculum routes are `/learn` and `/learn/[...slug]`, separate from the localized starter route group
- `content/` — MDX lessons and meta files by module and topic
- `data/` — typed exercise, visualization, and playground data by lesson
- `components/ui/` — shadcn (protected); `components/magic/` — Magic UI (protected)
- `components/shell/` — headers, footers, navigation wrappers
- `components/shared/` — used by multiple features only
- `components/mdx/` — callouts, Mermaid, and other MDX-usable components
- `components/lesson/` — lesson header, outcomes, summary, prev/next
- `components/playground/`, `components/visualization/`, `components/exercises/`, `components/path/` — feature components
- `lib/` — utils, Fumadocs source; `lib/validations/`, `lib/exercises/`, `lib/progress/`
- `hooks/`, `types/`, `tests/`, `context/`

## Component Placement

- Keep `components/` simple and feature-based; shared only when multiple features use it
- No deep nested trees; name by role, such as `step-player.jsx` or `mcq-exercise.jsx`
- Do not move finished components just to tidy; reorganize only when the active task touches them

## Adding Things

- New lesson: MDX + data files, reference by id, run validation and tests
- New exercise or visualization: add data only; no new component
- New exercise type: schema, checker with tests, component, register — only when an outcome needs it
- New dependency: stop and ask
