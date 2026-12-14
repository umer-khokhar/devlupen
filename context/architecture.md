# Architecture

## Stack

| Layer          | Tool                          | Purpose                                         |
| -------------- | ----------------------------- | ----------------------------------------------- |
| Framework      | Next.js 16 (App Router)       | Routing, rendering, static generation           |
| Content        | MDX; Fuma Docs                | Lesson authoring, navigation, search            |
| Code playground| Sandpack                      | Editable, runnable JavaScript examples          |
| Visualizations | React Flow + custom renderers | Step-by-step visual explanations                |
| Diagrams       | Mermaid                       | Static diagrams inside lesson prose             |
| Validation     | Zod                           | Content data, frontmatter, and storage schemas  |
| Styling        | Tailwind CSS v4 + shadcn/ui   | UI components and styling                       |
| Landing polish | Magic UI                      | Homepage effects only                           |
| Progress       | localStorage                  | Completion state, behind one module             |
| Testing        | Vitest + Playwright           | Logic tests and journey smoke tests             |
| Hosting        | Vercel                        | Deployment                                      |
| Language       | TypeScript strict             | Throughout                                      |

There is no backend, database, or auth in the foundation.

---

## Folder Structure

**Current scaffold:** `lib/source.ts` loads MDX from `content/docs/` for the localized Fumadocs starter route file, `app/(docs)/[lang]/docs/[[...slug]]/page.tsx`. The scaffold is not a published curriculum.

**Approved content pipeline:** `/learn` is the learning path entry and `/learn/[...slug]` renders lessons. The curriculum starts in English without locale prefixes. Reuse the installed Fumadocs MDX renderer, documentation layout, code blocks, and navigation, mapped to Devlupen semantic tokens. Keep the localized starter scaffold separate; it is not curriculum and is not linked from the homepage.

Curriculum MDX and navigation metadata live in `content/lessons/`, loaded by `lib/curriculum.ts`. The first sample remains an explicitly labeled draft until owner review; rendering a sample does not publish it. `/learn` starts as a content-pipeline entry, not the full Phase 2 learning path UI.

Curriculum search uses Fumadocs `createFromSource(curriculum)` at `/api/learn/search`, configured only in the `/learn` provider. It searches authored curriculum titles, headings, and text, independently of the localized starter's `/api/search`. The sidebar and mobile drawer open the shared search dialog, with Ctrl/Cmd+K, keyboard result selection, empty states, and Escape.

```
/
├── AGENTS.md
├── context/                     → project-overview, architecture, code-standards, ui-*, library-docs, build-plan, progress-tracker
├── content/lessons/             → English curriculum MDX + meta files, by module and topic
├── data/
│   ├── index.ts                 → Lesson data registry + lookup by lesson slug or component id
│   └── <lesson-slug>/           → index.ts, exercises.ts, visualizations.ts, playgrounds.ts, diagrams.ts
├── app/
│   ├── layout.tsx               → Root layout, providers
│   ├── (public)/page.tsx        → Homepage
│   ├── learn/page.tsx           → Learning path entry (full overview in Phase 2)
│   └── learn/[...slug]/page.tsx → Statically generated curriculum lessons
├── components/
│   ├── ui/                      → shadcn/ui only (protected)
│   ├── magic/                   → Magic UI only (protected)
│   ├── shell/                   → Navbar, Footer, wrappers
│   ├── homepage/                → Hero, HowItWorks, Features
│   ├── path/                    → PathOverview, ModuleCard, LessonRow, ProgressBar
│   ├── lesson/                  → LessonHeader, Outcomes, Summary, PrevNext, CompleteButton
│   ├── mdx/                     → Callout, Mermaid, Hook, and the MDX components map
│   ├── playground/              → Playground
│   ├── visualization/           → StepPlayer, FlowRenderer, StackRenderer
│   ├── exercises/               → Mcq, PredictOutput, ConnectNodes, ReviewCode, Feedback, HintLadder
│   └── shared/                  → Used by multiple features only
├── lib/
│   ├── source.ts                → Existing Fumadocs starter content source
│   ├── curriculum.ts            → English curriculum content source
│   ├── validations/             → Zod schemas
│   ├── exercises/               → Pure answer-checking functions
│   ├── progress/                → Progress interface + localStorage implementation
│   └── utils.ts
├── hooks/                       → useProgress, useStepPlayer, etc.
├── types/                       → Types not derived from schemas
└── tests/                       → Vitest content/schema tests + Playwright journeys
```

---

## System Boundaries

| Folder              | Owns                                                                          |
| ------------------- | ----------------------------------------------------------------------------- |
| `app/`              | Routes and layouts only. No lesson content, no exercise logic.                |
| `content/`          | Lesson prose in MDX and navigation meta. No logic, no inline data.            |
| `data/`             | Typed exercise, visualization, playground, and diagram data plus its registry. No React. |
| `components/`       | UI and interaction. Receive data as props. Never hardcode lesson content.     |
| `lib/exercises/`    | Pure answer-checking functions. No React, no storage.                         |
| `lib/progress/`     | The only code that touches localStorage.                                      |
| `lib/validations/`  | All Zod schemas for lesson frontmatter, exercises, visualizations, playgrounds, diagrams, and progress. Types are derived from them. |

---

## Data Flow

### Rendering a lesson

```
Request a lesson URL
        ↓
Lesson content source resolves MDX + validated frontmatter
        ↓
MDX renders with the shared components map
        ↓
<Exercise id="..." /> / <Visualization id="..." /> / <Playground id="..." />
        ↓
Component looks up its data by id from data/<lesson-slug>/
        ↓
Interactive component hydrates on the client (lazy-loaded when heavy)
```

### Answering an exercise

```
Learner submits answer
        ↓
Component calls pure checker in lib/exercises/
        ↓
Feedback component shows result, explanation, hint ladder, retry
        ↓
Local state only — nothing persisted
```

### Completing a lesson

```
Learner clicks Mark complete
        ↓
useProgress → lib/progress markComplete(lessonId)
        ↓
Validated write to localStorage
        ↓
Path overview and sidebar read progress and update
```

---

## Content Model

Lessons are MDX. Data is referenced by id, never inlined.

```mdx
---
title: Primitive vs Reference Values
description: ...
order: 2
outcomes:
  - Explain copy-by-value vs share-by-reference
lastVerified: 2026-12-01
---

<Hook id="ref-hook" />
## Values are copied, objects are shared
<Visualization id="ref-vs-value" />
<Playground id="mutation-demo" />
<Exercise id="ref-mcq-1" />
```

Conceptual data shapes (the Zod schemas in `lib/validations/` are the source of truth):

```ts
type Exercise =
  | { id; type: "mcq"; outcome; question; options: string[]; correctAnswer: number;
      hints: string[]; explanation; distractorNotes?: Record<number, string> }
  | { id; type: "predict-output"; outcome; code; expectedOutput; hints; explanation }
  | { id; type: "connect-nodes"; outcome; left: string[]; right: string[];
      connections: { from: string; to: string }[]; hints; explanation }
  | { id; type: "review-code"; outcome; code; issues: Flag[]; decoys: Flag[]; hints };

type Visualization = {
  id: string; renderer: "flow" | "stack";
  steps: { line?: number; narration: string; state: unknown }[];
};

type Playground = { id: string; code: string; instruction: string };
```

---

## Interaction Patterns

**Step player.** One `StepPlayer` owns step index, previous/next, counter, narration, and optional play/pause. It passes the current step to a renderer (`FlowRenderer` for React Flow, `StackRenderer` for stack/memory views). Renderers never own navigation.

**Playground.** One `Playground` takes `{ code, instruction }`, lazy-loads Sandpack, and always shows Run, Reset, and output.

**Exercises.** Each exercise component takes one exercise object, calls its checker, and renders through shared `Feedback` and `HintLadder`.

**Diagrams.** Mermaid for static diagrams only. React Flow for interactive graphs and connect-the-nodes.

---

## Progress Storage

```ts
// lib/progress/index.ts — the only module that knows about localStorage
getProgress(): Progress          // validated, falls back to empty
markComplete(lessonId: string): void
reset(): void
```

- Storage key is versioned (for example `devlupen:progress:v1`)
- Stores lesson ids and completion timestamps only
- Read on the client after mount to avoid hydration mismatch
- Replacing it with a database later changes only this module

---

## Invariants

Rules the AI agent must never violate:

- Lessons are MDX plus data by id. Never put lesson content, exercise data, or visualization steps inside components.
- Components never touch localStorage. Only `lib/progress/` does.
- Answer-checking logic lives in `lib/exercises/` as pure functions, never inside components.
- All content data is validated by a Zod schema. A broken id reference or invalid exercise must fail a build or test.
- Heavy libraries (Sandpack, React Flow, Mermaid) are dynamically imported with a fixed-size placeholder.
- Sandpack is for editable code only. Use the shared Fumadocs code block for read-only code.
- Visualizations are authored data. Never generate them from user code at runtime.
- Magic UI never appears inside lesson content.
- Never edit `components/ui/`, `components/magic/`, or generated Fumadocs output.
- Do not add a backend, database, auth, or global state library without an explicit context requirement.
- No hardcoded hex values or raw Tailwind color classes — use semantic tokens from `ui-tokens.md`.
- Interactive components must work by keyboard; connect-the-nodes needs a click-to-pair alternative.
- Interactive lesson components sit inside error boundaries so one failure never breaks a lesson.
