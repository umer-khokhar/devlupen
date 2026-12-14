# Build Plan

## Core Principle

Every interactive component is built with mock data first and verified visually inside a real lesson page before logic is wired. Then data, validation, and behavior are connected step by step. Reusable components come before lesson content. One lesson is built end to end before the others. Every feature must be visible and testable before moving to the next. No invisible phases.

---

## Phase 1 — Foundation

### 01 Homepage

The homepage is already built. Align it, do not rebuild it.

**Logic:**

- Review against `ui-tokens.md` and `ui-rules.md`; fix hardcoded colors or arbitrary values
- Keep the primary CTA **Explore a lesson** linked to `#lesson-preview`
- Keep the existing navbar section links: **Learning Path** (`#learning-path`) and **About** (`#about`). Do not link to the starter docs as curriculum
- Modules shown on the homepage match the planned curriculum

---

### 02 Content Pipeline (MDX)

Set up lessons as MDX content with navigation. Approved: reuse Fumadocs for an English-only curriculum at `/learn` and `/learn/[...slug]`, without locale prefixes. Keep the localized starter separate and homepage links unchanged during this step. Mermaid installation is approved. The sample is a draft pending owner review, not a published lesson.

**Logic:**

- Content source configured with one sample MDX lesson in `content/`
- Lesson route renders MDX with the app's layout and semantic tokens
- Sidebar and navigation come from meta files and frontmatter
- Shared MDX components map created in `components/mdx/` with Callout and code blocks
- Mermaid component created, client-only and lazy-loaded
- Sample lesson uses a callout, a code block, and a Mermaid diagram

---

### 03 Schemas and Content Validation

Zod schemas for all content data before any real lesson data is written.

**Logic:**

- Schemas in `lib/validations/` for lesson frontmatter, exercises (mcq, predict-output, connect-nodes, review-code), visualizations, playground configs, and progress storage
- Types derived with z.infer
- Content validation test: every id referenced in MDX exists in `data/`, every exercise passes its schema, every lesson has 2-3 outcomes
- Validation failure fails the test run with a readable message

---

### 04 Progress Module

Storage layer built before any UI depends on it.

**Logic:**

- `lib/progress/` exposes getProgress, markComplete, reset
- localStorage with versioned key; validated on read; empty or corrupt storage falls back to empty progress
- `useProgress` hook reads on the client after mount with no hydration mismatch
- Vitest tests cover empty, valid, corrupt, and reset cases

---

## Phase 2 — Learning Path and Lesson Shell

### 05 Learning Path Overview — Full UI

Build the complete path overview with mock data. No real progress yet.

**UI:**

- Module cards: Think Like an Engineer and Engineer in the AI Era
- Topic and lesson rows with order, title, description, and status (not started / completed)
- Coming soon state for topics without content
- Overall progress bar with percentage
- Open lesson button per available lesson

---

### 06 Lesson Page Layout — Full UI

Build the lesson shell with the sample lesson. No completion logic yet.

**UI:**

- Documentation-style layout with sidebar and table of contents
- Lesson header: title, description, outcomes list
- Prose with readable typography, code blocks, callouts
- Mark complete button at the end and a summary section
- Previous / Next lesson navigation
- Responsive: sidebar collapses on mobile

---

### 07 Wire Path and Lesson to Real Content

**Logic:**

- Path overview built from real content metadata and frontmatter
- Completion state and overall progress read from the progress module
- Mark complete button calls markComplete and updates sidebar and path
- Previous / Next resolved from lesson order
- Locked or missing lessons show Coming soon, never a broken link
- Switch the homepage primary CTA from `#lesson-preview` to the learning path only after its URL is approved and the page is reachable

---

## Phase 3 — Interactive Components

Each component is built with mock data in the sample lesson first, then wired to schema-validated data in `data/`.

### 08 Code Playground (Sandpack)

**UI:** Editor with initial code, Run output panel, Reset button, short instruction above, fixed-height loading placeholder.

**Logic:** Playground takes `{ id }`, loads its config from data, lazy-loads Sandpack, JavaScript template only. Reset restores original code. Error boundary around it.

---

### 09 StepPlayer + Flow Renderer (React Flow)

**UI:** Graph with nodes and edges, previous and next buttons, step counter, narration panel, active node and edge highlighted.

**Logic:** StepPlayer owns step index and controls; FlowRenderer renders the current step state. Visualization loaded by id and validated. Keyboard operable. Optional play/pause only if reliable. Interaction disabled except what a lesson needs.

---

### 10 Stack Renderer

**UI:** Call stack and scope or memory view for execution flow, highlighted active frame, optional highlighted source line beside it.

**Logic:** StackRenderer plugs into the existing StepPlayer with no changes to player logic. Reuses the same visualization schema with `renderer: "stack"`.

---

### 11 Feedback, Hint Ladder, and MCQ

**UI:** Question, options, Check button, correct and incorrect states using text and icons (not color alone), hint buttons, explanation panel, Try again button.

**Logic:**

- Checker is a pure function in `lib/exercises/` with Vitest tests
- Hint ladder reveals hint 1, then hint 2, then the full explanation
- Wrong answers show the distractor note for that option when present
- Feedback and HintLadder are shared components used by all exercise types

---

### 12 Predict the Output

**UI:** Code block, prediction input, Reveal button, expected output and explanation after reveal.

**Logic:** Learner commits a prediction before reveal. Checker normalizes whitespace and compares to expected output. Shows match or mismatch with explanation. Uses shared Feedback and HintLadder.

---

### 13 Connect the Nodes

**UI:** Two columns of items, connection lines, Check button, per-connection correct and incorrect markers.

**Logic:** Built with React Flow. Click-to-pair alternative to dragging with visible focus, keyboard operable. Checker validates the full set of connections. Explanation shown after check, retry supported.

---

## Phase 4 — Lesson Content

Write content only after the components it uses are working. Build one lesson end to end first. AI-drafted prose is reviewed and rewritten by the owner before a lesson is marked done.

### 14 Lesson: Primitive vs Reference Values (test lesson)

MDX, outcomes, hook, one Flow visualization, 1-2 playgrounds, MCQs, one predict-output, one connect-the-nodes, summary. Every JavaScript claim verified by running it. This lesson sets the pattern for all others.

---

## Phase 5 — Quality and Release

### 18 Responsive and Accessibility Pass

- All pages and interactive components verified on mobile and desktop
- Keyboard-only walkthrough of every exercise and visualization
- Focus states, labels, and non-color feedback checked
- Reduced-motion behavior verified

---

### 19 Tests

- Vitest: checkers, schemas, progress module, content validation
- Playwright smoke: open path → open lesson → answer an exercise → mark complete → progress persists after reload
- Fix failures; no skipped tests

---

### 20 Deploy and Documentation

- Deploy to Vercel with a clean build
- README: what Devlupen is, how to run it, how to add a lesson, exercise, and visualization
- `architecture.md` and `code-standards.md` reviewed against the real implementation

---

## Feature Count

| Phase                                 | Features |
| ------------------------------------- | -------- |
| Phase 1 — Foundation                  | 4        |
| Phase 2 — Learning Path and Lesson    | 3        |
| Phase 3 — Interactive Components      | 6        |
| Phase 4 — Lesson Content              | test     |
| Phase 5 — Quality and Release         | 3        |
| **Total**                             | **20**   |
