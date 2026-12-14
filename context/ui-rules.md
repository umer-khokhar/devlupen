# UI Rules

Concise rules for building every Devlupen screen: homepage, learning path, lessons, and interactive components. The built homepage sets the visual language; these rules define component appearance and behavior. Use [UI Tokens](ui-tokens.md) for token values and utility names.

**Character:** quiet, technical, reading-first. Thin borders, flat surfaces, calm headings, very simple buttons. One orange accent for emphasis, never for large fills.

---

## Design Principles

When a UI decision is unclear, pick the option that serves the learner's job.

| Learner job | UI consequence |
| --- | --- |
| "Get to learning fast" | One primary action per page; once lessons are published, keep a lesson one click from the homepage |
| "Understand, don't just read" | Interactive pieces sit inside the lesson flow, never on separate pages |
| "Know where I am and what's next" | Progress, position, and next step are always visible |
| "Trust what I'm learning" | Illustrative content says "Illustrative preview"; unbuilt content says "Planned" or "Coming soon" |
| "Recover from being wrong" | Mistakes get calm feedback, a hint, and a retry, never a dead end |

Optimize for: time to first lesson, lesson completion, and retry after a wrong answer (retrying is a good sign).

---

## Foundations

**Theme.** Foundation lessons must support light and dark. Verify every new lesson component in both themes. Use shared semantic token overrides instead of component-level `dark:` variants. The homepage keeps its existing navbar toggle and light and dark palette. The content pipeline registers its reading, surface, border, button, accent, and info tokens in `app/globals.css`; later interaction tokens still need dark values before use.

**Font.** Manrope for UI, headings, and prose; Montserrat for display accents; Geist Mono for code, step numbers, and small labels. Load these variable fonts via `next/font/google` and expose them through `@theme inline`. System fonts are fallbacks only.

**Layout.**
- Marketing pages: centered `max-w-6xl`, `px-4 sm:px-6`, section rhythm `py-12` mobile to `py-24` desktop
- Reading content: `max-w-prose`
- Gap between content blocks `gap-6`; between cards `gap-4`
- One alternate band (`bg-surface-secondary`) per marketing page; never two in a row
- Mobile first: single column, nothing scrolls sideways except code

---

## Page Types

| Page | Structure |
| --- | --- |
| Homepage and About | Navbar, marketing sections, footer |
| Learning path | Navbar, page header with overall progress, module sections with lesson rows |
| Lesson | Navbar, left docs sidebar, content column, right table of contents, previous and next at the end |
| Not found and error | Navbar, centered message, one recovery action |

Every page has exactly one `h1` and one primary action.

---

## Navigation

**Navbar (all pages).** Logo and name left, links center ("Learning Path", "About"), theme toggle and one primary action right.
- `h-14`, `border-b border-border`, `bg-background`, `sticky top-0` allowed
- Links `text-sm font-medium`; active `text-text-primary`, inactive `text-text-secondary`; no underline
- On lesson pages the primary action becomes the current lesson context or is removed

**Docs sidebar (lesson pages).** `w-64`, grouped by module and topic.
- Item `text-sm`; inactive `text-text-secondary hover:bg-surface-secondary`; active `bg-accent-muted text-accent-text font-medium`
- Completed lessons show a `text-success` check icon; "Coming soon" items are not links
- On mobile it becomes a menu opened from a labeled button ("Lessons"). Overlay components from libraries may use `fixed`

**Table of contents (lesson pages, large screens).** `text-sm text-text-muted`, active heading `text-text-primary`.

**Approved lesson layout reference:** `context/designs/lesson-layout.png`. Use a full-width sticky header above the three-column documentation layout. The left navigation sits on the muted shell; the centered lesson and right rail share a bordered surface with rounded top corners. Put the light/dark switcher only at the header's right edge, never at the sidebar bottom. The right rail places **Copy Markdown** above the heading timeline. Keep Devlupen branding and tokens; do not add authentication or external AI actions from the reference. On smaller screens, keep the theme switcher in the header, use the library's lesson drawer and TOC popover, and expose copying above the lesson.

**Sidebar search and reading alignment.** A rounded search control sits above the curriculum navigation, including in the mobile drawer. It opens real curriculum-only search with Ctrl/Cmd+K; never query the localized starter index. The breadcrumb, title, description, prose, code, and diagrams share one reading-width column centered precisely between the left sidebar and right timeline. Do not leave a narrower prose block left-aligned inside a wider article.

**Previous and next.** Two bordered cards at the end of a lesson: direction label in `text-xs text-text-muted`, lesson title below. Disabled or absent at the ends of the path.

---

## Cards and Panels

```
bg-surface  border border-border  rounded-xl  p-6 (p-4 compact)  no shadow
```

- Depth comes from borders and surface contrast. Reserve shadows for overlays such as popovers and menus
- Never fill a card with accent color. Color goes inside: icons, labels, status text
- Anatomy: optional icon, title (`text-base font-semibold`), description (`text-sm text-text-secondary`), optional meta row
- Linked cards are fully clickable, with `hover:border-border-strong` and a visible focus ring
- Never nest more than two radius levels

---

## Buttons

Three variants only.

| Variant | Use | Style |
| --- | --- | --- |
| Primary | The one main action in a view | `bg-button text-button-foreground`, no border or shadow |
| Secondary | Supporting action | `border border-border-strong text-text-primary`, transparent |
| Ghost link | Tertiary or navigational, often with an arrow | `text-text-secondary hover:text-text-primary` |

```
text-sm font-medium, h-9 px-4 (page CTAs h-10 px-5)
rounded-full for page and navbar CTAs; rounded-md for in-lesson controls
hover: subtle opacity or border change, duration-150
focus: ring-2 ring-accent-text ring-offset-2
disabled: opacity-50 + aria-disabled
```

- Primary buttons are inverse (light on dark, dark on light), not orange
- One primary button per view; pair with at most one ghost link
- Arrow icons are decorative (`aria-hidden`); icon-only buttons need `aria-label` and a `h-9 w-9` minimum target
- No gradients, glows, or animated fills

---

## Badges, Status, and Progress

- Status is small text, not heavy badges: `text-xs font-medium`
  - Planned and Coming soon: `text-text-muted`; Preview available: `text-accent-text`; Completed: `text-success-foreground` with a check icon
- Pill badges (`rounded-full px-2 py-0.5 text-xs`) only for emphasized state: correct, incorrect, completed
- Progress bar: `h-2 rounded-full`, track `bg-surface-secondary`, fill `bg-accent`; completed lessons or paths use `bg-success`
- Always pair a bar with text: "2 of 4 lessons complete". Use `tabular-nums`
- Tags under a card or lesson ("Problem solving"): `text-xs text-text-muted`, no fills

---

## Lesson Content

**Header.** Title (`h1`, `text-3xl font-semibold tracking-tight`), description, then an "Outcomes" list ("What you'll be able to do"), 2-3 short items.

**Prose.** `text-base leading-relaxed text-text-secondary`, headings in `text-text-primary`, `max-w-prose`. H2 `text-2xl`, H3 `text-lg`, both `font-semibold`. Space sections with `mt-10`. Links `text-accent-text underline-offset-4 hover:underline`.

**Callouts.** `rounded-lg border-l-2 p-4`, icon + short bold label + text. Variants and colors from `ui-tokens.md` (Info, Tip, Warning, Danger). Max one callout in view at a time.

**Inline code.** `bg-surface-secondary rounded px-1 py-0.5 font-mono`.

**Code blocks.** `bg-surface border border-border rounded-lg font-mono text-sm leading-6`; optional filename header uses `bg-surface-secondary border-b border-border`; highlighted line `bg-accent-muted` with a 2px `border-accent` left bar; result comments (`// 1`) in `text-text-muted`; long lines scroll inside the block.

**Tables.** Header `text-xs font-medium text-text-muted`, rows separated by `border-t border-border`, no zebra stripes, wide tables scroll inside their container.

**Diagrams (Mermaid).** Inside a bordered container with a text explanation next to it. Diagrams never carry meaning alone.

**Hook.** A short "Predict first" block: small code, a question, a Reveal button. Styled as a normal card.

**Summary.** Recap list, then "Mark lesson complete" (primary), then Previous and Next.

---

## Interactive Components

All live inside the lesson column and look like part of the lesson (card style, same type scale).

**Playground.** Card with a header: title left, "Run code" and "Reset code" right. Editor and output side by side on `lg`, stacked on mobile. Output panel has a label ("Output") and an empty state ("No output yet. Run the code to see the result."). Fixed-height placeholder while loading.

**Step player.** Visualization area, narration below, then controls: "Previous step", "Next step", counter "Step 2 of 6" in `tabular-nums`. Use icon-and-text buttons with a minimum `h-9` target and visible focus. Disabled controls use `text-text-subtle` with `aria-disabled`. Active node, edge, frame, or line uses the accent highlight (`border-accent bg-accent-muted`). Controls stay in a fixed position as steps change. Value and reference nodes differ by color, border style, and text label — never color alone.

**Exercise panel.** Question first, then options or input, then one primary action ("Check answer"). Options are full-width rows `border border-border rounded-lg p-3`; selected `border-accent bg-accent-muted`. Feedback appears directly under the action — never in a toast — using the Feedback and Status table in `ui-tokens.md` (icon + label + color). A wrong answer shows "Not quite." plus the misconception, then "Show hint" and "Try again". Hints reveal one level at a time.

**Connect nodes.** Two columns with connection lines. Supports click-to-pair as well as drag. Per-connection correct/incorrect markers use icons as well as color.

**Review code.** Code block with selectable lines (button per line, visible focus). Selected line `bg-accent-muted`; after checking, flagged lines show a real-issue or decoy marker with an explanation.

**Motion in visualizations.** Auto-playing animation longer than 5 seconds needs a visible Pause control and must respect reduced motion.

---

## Learning Path Page

- Header: page title, one-line description, overall progress bar and text
- One section per module: Section Header pattern, then lesson rows
- Lesson row: mono order number, status text, title (`text-lg font-semibold`), description, tags; `border-t border-border py-6`
- Available lessons link with a ghost link ("Start lesson" or "Continue lesson"); planned items are plain text with "Coming soon" and are not interactive
- Completed rows show a check and "Lesson complete"

---

## Forms and Inputs

```
bg-surface  border border-border-strong  rounded-md  px-3 py-2  text-sm text-text-primary
placeholder: text-text-muted    focus: focus-visible:ring-2 focus-visible:ring-accent-text
```

Always a visible label; placeholders never replace labels. Search uses the same style with a leading icon.

---

## Empty, Loading, and Error States

Every section that can be empty, load, or fail has a state.
- Empty: short `text-text-muted` text and one next action
- Loading: skeleton at final dimensions; heavy libraries (Sandpack, React Flow, Mermaid) use fixed-height placeholders
- Error: plain text and a recovery action, using the copy in `ui-tokens.md`. Never raw errors. Interactive components sit in error boundaries so one failure doesn't break the lesson

---

## Marketing Patterns (homepage and About only)

- **Section header:** eyebrow (`text-xs font-medium text-accent-text`, sentence case, max 4 words), heading (`text-3xl` to `text-4xl font-semibold tracking-tight`), supporting text (max 2 sentences). The hero may accent its second heading line; only one per page
- **Window frame:** `rounded-xl border border-border bg-surface` with three neutral dots (`bg-border-strong`) and a mono label ("Lesson preview" or "Illustrative preview"). Only for previews and demos, never for real lessons
- **Segmented tabs:** `rounded-full border border-border p-1`; active item `bg-surface-secondary`; real tab semantics and arrow keys; 2-5 items
- **Accordion (FAQ):** full-width question button with plus/minus icon, `aria-expanded`, answer `max-w-prose text-text-secondary`
- **Footer:** logo, one-line tagline, two links, copyright

---

## Motion

- `transition-colors duration-150` by default; `duration-200 ease-out` for step changes
- No decorative loops in lesson content; the homepage hero may animate with a Pause control
- Everything respects `prefers-reduced-motion`

---

## Interface Copy

Full strings live in `ui-tokens.md`. Core rules:
- Marketing headings and eyebrows: sentence case. Navigation items and page or lesson titles: title case
- Buttons: verb + object, 2-4 words. Never "Submit" or "Click here"
- Calm and encouraging; never blame the learner; no hype
- UI sentences under 14 words; link text describes the destination
- Claims must be true: if content is planned, say "Planned"

---

## Accessibility

- Visible focus on every interactive element (`ring-2 ring-accent-text` for planned lesson UI; the homepage uses its scoped focus token)
- Text contrast 4.5:1 in both themes; check orange text in light mode
- Feedback uses icon + text + color
- Every control is keyboard operable; tabs, accordions, and menus follow standard patterns
- Decorative images and icons are `aria-hidden`; informative ones have text alternatives

---

## Token Dependencies

Use the semantic aliases in [UI Tokens](ui-tokens.md):
- Use `text-accent-text` and `ring-accent-text` for readable orange text and visible focus. Reserve `accent` for decorative highlights and fills such as progress bars
- Use `bg-button text-button-foreground` for neutral primary buttons
- Provide theme values for every semantic token used in lessons before release
- Use `value` and `reference` tokens for teaching visuals, with labels and distinct border styles
- Warning (amber) always with icon and label so it isn't confused with the accent

---

## Do Nots

- Never use `dark:` variants, hardcoded colors, or raw Tailwind color classes
- Never fill cards or buttons with the accent color
- Never add gradients, glows, or shadows to cards and buttons
- Never use more than three button variants or more than one primary button per view
- Never show an unfinished lesson as available, or illustrative content as a real lesson
- Never rely on color alone to convey meaning
- Never use `position: fixed` except where a library requires it; the navbar uses `sticky`
- Never create a new component style when a documented pattern exists
