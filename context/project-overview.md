<!-- Project overview: what you're building, why, and who it's for -->

# Project Overview

## About the Project

Devlupen is an interactive learning platform that helps self-taught developers understand how software works and use AI coding tools with engineering judgment. Learners build that judgment by predicting what code will do, testing their reasoning, and explaining the result.

---

## The Problem It Solves

A tutorial can get a developer to working code without preparing them to explain why it works or what will break when an input changes. An AI tool can produce code just as quickly while leaving the developer to spot hidden assumptions and missing edge cases.

Devlupen gives learners a repeatable way to work through both situations: make a prediction, trace what happens, test it, and explain the result. When working with AI, learners apply the same habits by specifying the intended behavior before coding and checking the generated code against it.

---

## Pages

```text
/                         → Existing homepage with curriculum and interactive lesson previews
Learning path             → Planned overview of modules, topics, published lessons, and progress
Individual lesson         → Planned lesson page with explanations, practice, and completion controls
```

The existing localized Fumadocs scaffold is not a published curriculum. Approved curriculum routes are `/learn` and `/learn/[...slug]`, initially English-only without locale prefixes. Curriculum pages reuse the Fumadocs renderer and layout with Devlupen tokens. The homepage preview is a standalone demo, not a published lesson.

---

## Navigation

1. **Homepage header:** Devlupen wordmark, **Learning Path** (`#learning-path`), **About** (`#about`), theme toggle, and **Explore a lesson** (`#lesson-preview`). Keep the preview CTA until the learning path URL is approved and the page is reachable.
2. **Learning path:** Browse modules, then topics, then published lessons. Topics without content show **Coming soon** without a lesson link.
3. **Lesson layout:** Use the sidebar to browse the curriculum in path order and the **Previous** and **Next** links to move between published lessons.

---

## Core User Flow

### Discover and Choose a Lesson

1. The learner visits the homepage to see what Devlupen teaches and what to expect from its lessons.
2. They open the learning path and see available lessons and any progress saved in this browser.
3. They open the first lesson or choose another published lesson directly, without signing in.

### Work Through a Lesson

The learning loop is **Discover → Understand → Visualize → Experiment → Practice → Get Feedback**. A lesson uses only the steps and interactions that serve its outcomes.

1. When a prediction hook helps, the learner commits to a prediction before seeing the result and explanation.
2. They read short explanations and code examples that show why the concept matters and how it works.
3. Where useful, they step through a narrated visualization or follow a prompt to edit, run, and reset a JavaScript example.
4. They practice through activities such as predicting output, answering a concept question, matching related items, or reviewing an AI-written snippet. Feedback explains misconceptions, offers two hints before the full explanation, and supports retry where appropriate.

### Complete and Continue

1. The learner reads a recap of what they can now do and marks the lesson complete.
2. Devlupen saves completion in the current browser and updates overall progress based on published lessons only.
3. The learner follows the next-lesson link when available or returns to the learning path. Completion remains visible after a reload.

---

## Data Architecture

### Curriculum and Lessons

- Path metadata defines module, topic, and lesson order. The curriculum can grow without assuming a fixed lesson count.
- **Think Like an Engineer:** JavaScript Core Concepts; Problem-Solving & Computational Thinking; How Applications Work; Engineering Habits (debugging, testing, Git, code organization, and maintainability); Approaching Frameworks & Libraries.
- **Engineer in the AI Era:** Understanding Development in the AI Era; How AI Coding Tools Work; Building Software with AI; Planning & Specifying Before Coding; Reviewing & Verifying AI-Generated Code; Making Better Engineering Decisions.
- Lessons live in MDX. Frontmatter declares two or three concrete learning outcomes and a `lastVerified` date when the lesson depends on a specific AI tool. Teach principles that hold up as tools change.
- MDX references exercises, visualizations, and playgrounds by ID. Their configurations live in typed data files and are validated before publication. Every exercise maps to an outcome.
- Authors update the curriculum and lesson data. Learner edits, answers, and progress must never modify the published source content.

### Learner Progress

- Completed lesson IDs live in browser `localStorage` behind `getProgress`, `markComplete`, and `reset`.
- Progress changes when the learner marks a lesson complete or progress is explicitly reset. Opening a lesson does not count as completion.
- The path and lesson navigation read this state to show completion. Empty or corrupt storage must not prevent learners from opening lessons.

---

## Features In Scope

- The existing homepage and standalone lesson preview, plus a growing learning path that distinguishes published lessons from upcoming topics.
- A shared documentation-style lesson layout with clear headings, readable code blocks, callouts, a sidebar, and previous/next navigation.
- Authored, narrated visualizations with step controls and focused JavaScript playgrounds with edit, run, output, and reset.
- Reusable exercises and feedback tied to learning outcomes. Add new exercise types when a lesson needs them.
- Account-free completion and progress in the current browser.
- Readable lessons and usable practice on mobile, with visible keyboard focus, alternatives to dragging, and support for reduced motion.

---

## Features Out of Scope

- AI tutor, generated exercises, and personalized recommendations: later features; the foundation uses authored content and static hints.
- Accounts, a progress dashboard, and cross-device sync: browser-local progress is sufficient for the foundation.
- A full browser IDE, cloud execution, and diagrams generated from edited code: playgrounds and authored diagrams serve focused lesson outcomes.
- Payments, gamification, community features, and a CMS: none is required for the core learning experience.

---

## Tech Stack

- **Frontend:** Existing Next.js App Router project with React, TypeScript, Tailwind CSS, shadcn/ui, and Magic UI adaptations. Preserve the existing visual direction.
- **Backend:** No separate backend required for the foundation.
- **Database:** None for the foundation; progress is stored in the browser.
- **Auth:** None. Learners can open lessons and save local progress without an account.
- **AI:** AI-assisted engineering is taught in the curriculum. No model API is required for the foundation.
- **Other:** MDX lessons use the approved Fumadocs renderer and documentation layout. Mermaid is installed for static diagrams. Planned tools include lazy-loaded Sandpack for playgrounds, React Flow or custom views for visualizations, Motion where it helps explain a concept, and Zod for content validation. Use Vitest for unit tests and Playwright or equivalent for learner-journey smoke tests. Railway is the proposed hosting option.

---

## Analytics Events

No analytics events are defined for the foundation. Browser-local lesson completion is product state, not telemetry.

---

## Target User

A self-taught developer who knows basic JavaScript and can follow examples but wants to predict how unfamiliar code will behave, trace what an application is doing, and explain their reasoning. They may already use AI coding tools and want to review the output, catch mistakes, and verify changes without relying on the tool's confidence.

---

## Success Criteria

- Every published lesson is reachable without an account from the learning path. Upcoming topics are labeled **Coming soon** and excluded from progress.
- Every published lesson declares two or three outcomes, every exercise maps to an outcome, and every claim about JavaScript behavior is checked by running the code. Invalid interaction data or broken references fail validation before publication.
- Where present, diagrams support step-by-step navigation, playgrounds support edit/run/reset, and exercises explain why an answer is right or wrong.
- Marking a lesson complete updates path progress and survives a reload in the same browser. An end-to-end smoke test covers this journey.
- Lessons are readable and practice is usable on mobile. Learners can complete interactions with a keyboard, and animated views respect reduced-motion preferences.

Release scope, lesson counts, and schedules belong in a separate scope document.
