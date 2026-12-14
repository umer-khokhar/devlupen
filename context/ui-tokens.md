# UI Tokens

Design tokens for Devlupen. This guide defines token values and utility names. See [UI Rules](ui-rules.md) for component appearance and behavior. Use semantic color tokens rather than hardcoded colors or raw Tailwind palette classes in components.

**Design direction:** technical, calm, precise. Neutral surfaces keep the focus on reading. **Devlupen Orange (`#FF580C`)** is the only brand accent. Use its text variants for links, labels, and focus, and keep primary buttons neutral. Feedback and teaching colors have separate meanings.

---

## Homepage Palette

[`landing-theme.ts`](../components/landing-page/shared/landing-theme.ts) is the source of truth for the live homepage palette. Its variables are scoped to `[data-devlupen-landing]` and resolve for both light and dark mode.

| Role | Homepage token | Light | Dark |
| --- | --- | --- | --- |
| Brand mark and decorative accents | `--accent` | `#FF580C` | `#FF580C` |
| Accent text and focus outlines | `--accent-text` | `#C2410C` | `#FF7A33` |
| Tinted highlight surface | `--accent-tint` | `#FFF1EA` | `#2A1C16` |
| Decorative accent border | `--accent-line` | `#FFD9C7` | `rgba(255, 88, 12, 0.32)` |
| Page background | `--bg` | `#FFFFFF` | `#0B0C0F` |
| Primary surface | `--surface` | `#FFFFFF` | `#14161A` |
| Secondary surface | `--surface-2` | `#F7F8FA` | `#1B1E23` |
| Border | `--line` | `#E5E7EB` | `#2A2D33` |
| Strong border and neutral preview dots | `--line-strong` | `#D1D5DB` | `#454B55` |
| Primary text | `--text` | `#111318` | `#F4F2EE` |
| Supporting text | `--muted` | `#5B6270` | `#A0A6B2` |
| Primary button fill | `--button-bg` | `#111318` | `#F4F2EE` |
| Primary button label | `--button-text` | `#FFFFFF` | `#111318` |

Use `--accent-text` for readable orange text. It delivers 5.18:1 on white and 7.53:1 on the dark page background. Raw brand orange has only 3.16:1 contrast against white, so do not pair it with white for normal-sized text or button labels.

### Homepage Layout

- `--content-width` uses Tailwind's `--container-6xl`; `--gutter` uses spacing 4, then spacing 6 at `sm`.
- `--section-space` uses spacing 12 on mobile and spacing 24 at the existing 900px desktop breakpoint.
- `--editorial-title` uses `--text-3xl`, then `--text-4xl` on desktop.
- `--radius-small` uses `--radius-md`; `--radius-card` and `--panel-radius` use `--radius-xl`.
- Fluid hero type (`--hero-title`), preview dimensions (`--preview-columns`, `--preview-art-width`, `--preview-body-height`, `--preview-body-height-desktop`), and diagram node sizing (`--loop-node-width`) are registered in `app/globals.css`. Reuse these rather than adding one-off dimension utilities.
- Preview frames and cards have no shadow or glass effects. Only the navigation popup uses `--soft-shadow`.
- The loop tracer's keyframes live in `app/globals.css`; its Tailwind animation pauses offscreen or on request and is disabled for reduced motion. Reduced-motion reveal content remains immediately visible.

## How to Use

On the homepage, use its scoped Tailwind CSS v4 utilities, such as `text-(--accent-text)`. The rest of this guide specifies tokens for the planned lesson UI. Those `--color-*` aliases are intended for `@theme` in `app/globals.css`; the full set is not registered there yet.

```tsx
// Correct
className="bg-surface text-text-primary border-border"

// Never — hardcoded hex or raw Tailwind palette classes
className="bg-[#FF580C] text-white border-gray-200"
```

Foundation lessons must support both light and dark. The content pipeline now registers the subset below through `--lesson-*` variables scoped to `[data-devlupen-curriculum]` in `app/globals.css`, with `.dark` overrides and Fumadocs aliases. Homepage fallback values remain unchanged. Unused feedback, progress, and teaching tokens below remain proposed; define and verify their dark values before using them.

### Implemented Curriculum Tokens

| Role | Shared variable | Light | Dark |
| --- | --- | --- | --- |
| Background and surface | `--lesson-surface` | `#ffffff` | `#0b0c0f` |
| Secondary surface | `--lesson-surface-secondary` | `#f7f8fa` | `#1b1e23` |
| Border | `--lesson-border` | `#e5e7eb` | `#2a2d33` |
| Strong border | `--lesson-border-strong` | `#d1d5db` | `#454b55` |
| Primary text | `--lesson-text-primary` | `#111318` | `#f4f2ee` |
| Secondary text | `--lesson-text-secondary` | `#5b6270` | `#a0a6b2` |
| Muted text | `--lesson-text-muted` | `#6b7280` | `#a0a6b2` |
| Accent text and focus | `--lesson-accent-text` | `#c2410c` | `#ff7a33` |
| Active navigation surface | `--lesson-accent-muted` | `#fff1ea` | `#2a1c16` |
| Primary button | `--lesson-button` | `#111318` | `#f4f2ee` |
| Button label | `--lesson-button-foreground` | `#ffffff` | `#111318` |
| Info border | `--lesson-info` | `#0284c7` | `#38bdf8` |
| Info surface | `--lesson-info-muted` | `#f0f9ff` | `#0c2330` |
| Info text and icon | `--lesson-info-foreground` | `#0369a1` | `#7dd3fc` |

`lib/diagram-theme.ts` resolves these CSS values for Mermaid; it does not maintain another color palette. Diagram placeholders and renderers share `h-80`. The existing localized starter is not restyled as curriculum.

### Lesson Layout Tokens

- `--lesson-shell`: `#f3f4f5` light / `#111316` dark, for the header and left navigation ground.
- `--lesson-header-height`: spacing 14; `--lesson-sidebar-width` and `--lesson-rail-width`: spacing 67 (268px).
- `--lesson-reading-width`: `65ch` plus spacing 24, including desktop article padding. Header and body share this centered column; prose does not add another max-width.
- `--lesson-grid-columns`, `--lesson-grid-columns-desktop`, and `--lesson-grid-columns-wide` define mobile, sidebar-only, and three-column layouts. Grid tokens reference globally defined dimensions, not Fumadocs variables defined only on descendant elements.
- `--lesson-grid-areas` and `--lesson-grid-areas-desktop` place the full-width header, sidebar, reading panel, TOC popover, and right rail. The reading panel and right rail share one full-height bordered background.
- Sidebar and TOC active states use neutral text/surfaces to match the approved documentation reference. The orange brand mark and content accent tokens are unchanged.

---

## Planned Lesson UI Tokens (Light Values)

The brand, surfaces, primary text, and button colors below follow the homepage's light palette. The remaining values are lesson-specific.

```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  --font-accent: var(--font-montserrat), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}

@theme {
  /* Backgrounds and surfaces */
  --color-background: #ffffff;
  --color-surface: #ffffff;
  --color-surface-secondary: #f7f8fa;

  /* Borders */
  --color-border: #e5e7eb;              /* gray-200 */
  --color-border-subtle: #f3f4f6;       /* gray-100 */
  --color-border-strong: #d1d5db;       /* gray-300 */

  /* Text */
  --color-text-primary: #111318;
  --color-text-secondary: #5b6270;
  --color-text-muted: #6b7280;          /* gray-500, AA on white */
  --color-text-subtle: #9ca3af;         /* gray-400, decorative or disabled only */

  /* Brand orange and its semantic variants */
  --color-accent: #ff580c;
  --color-accent-text: #c2410c;
  --color-accent-light: #ffd9c7;
  --color-accent-muted: #fff1ea;

  /* Neutral primary action */
  --color-button: #111318;
  --color-button-foreground: #ffffff;

  /* Success — emerald (correct, completed) */
  --color-success: #059669;
  --color-success-light: #d1fae5;
  --color-success-muted: #ecfdf5;
  --color-success-foreground: #047857;

  /* Error — rose (incorrect, failures) */
  --color-error: #e11d48;
  --color-error-light: #ffe4e6;
  --color-error-muted: #fff1f2;
  --color-error-foreground: #be123c;

  /* Warning — amber (cautions) */
  --color-warning: #f59e0b;
  --color-warning-light: #fef3c7;
  --color-warning-muted: #fffbeb;
  --color-warning-foreground: #b45309;

  /* Info — sky (neutral information) */
  --color-info: #0284c7;
  --color-info-light: #e0f2fe;
  --color-info-muted: #f0f9ff;
  --color-info-foreground: #0369a1;

  /* Teaching visuals — value vs reference */
  --color-value: #0284c7;               /* sky-600, primitive values */
  --color-value-muted: #f0f9ff;
  --color-reference: #ea580c;           /* orange-600, objects and references */
  --color-reference-muted: #fff7ed;
  --color-reference-foreground: #c2410c;

  /* Overlays */
  --color-overlay: #111827;
}
```

Radius, spacing, and shadow use Tailwind's default scales — no custom radius tokens.

---

## Color Usage Guide

| Element | Token |
| --- | --- |
| Page background | `bg-background` |
| Cards, panels, code blocks | `bg-surface` + `border-border` |
| Inline code, hover, table header | `bg-surface-secondary` |
| Headings, primary text | `text-text-primary` |
| Body supporting text | `text-text-secondary` |
| Captions, placeholders, metadata | `text-text-muted` |
| Disabled or decorative only | `text-text-subtle` |
| Primary button | `bg-button text-button-foreground` |
| Active nav, links, accented labels | `text-accent-text` |
| Selected or active highlight | `bg-accent-muted text-accent-text` |
| Focus ring | `ring-2 ring-accent-text ring-offset-2` |

**Rules:** Keep surfaces neutral and use orange sparingly. Use a label, icon, or shape alongside semantic color. Never use `text-text-subtle` for meaningful text; it fails contrast.

### Feedback and Status

| State | Background | Border | Text and icon |
| --- | --- | --- | --- |
| Correct | `bg-success-muted` | `border-success-light` | `text-success-foreground` + check icon |
| Incorrect | `bg-error-muted` | `border-error-light` | `text-error-foreground` + x icon |
| Hint | `bg-accent-muted` | `border-accent-light` | `text-accent-text` + lightbulb icon |
| Explanation | `bg-surface-secondary` | `border-border` | `text-text-primary` |
| Completed lesson | `bg-success-muted` | — | `text-success-foreground` + check icon |
| Coming soon badge | `bg-surface-secondary` | — | `text-text-muted` |

Never rely on color alone: every state pairs a color with an icon and text.

### Callouts

| Variant | Background | Left border | Icon |
| --- | --- | --- | --- |
| Info | `bg-info-muted` | `border-info` | info |
| Tip | `bg-accent-muted` | `border-accent` | lightbulb |
| Warning | `bg-warning-muted` | `border-warning` | alert triangle |
| Danger | `bg-error-muted` | `border-error` | alert octagon |

### Teaching Visuals

| Element | Tokens |
| --- | --- |
| Primitive value node | `bg-value-muted` `border-value` `text-info-foreground`, rounded-md |
| Reference or object node | `bg-reference-muted` `border-reference` `text-reference-foreground`, rounded-lg with a dashed border |
| Default node or frame | `bg-surface` `border-border` |
| Active step (node, edge, stack frame) | `bg-accent-muted` `border-accent` `ring-2 ring-accent-light` |
| Edge, default | `--color-border-strong` stroke; active edge uses `--color-accent` |
| Highlighted source line | `bg-accent-muted` with a 2px `border-accent` left bar |
| Step narration panel | `bg-surface` `border-border` |

Value and reference differ by color, border style, and a text label ("value" or "reference") — never color alone.

---

## Typography

Shared variable fonts are loaded via `next/font/google`: **Manrope** for text (`font-sans`), **Montserrat** for display accents (`font-accent`), and **Geist Mono** for code (`font-mono`).

| Element | Class | Weight | Leading | Color |
| --- | --- | --- | --- | --- |
| Hero heading | `text-5xl tracking-tight` | 600 | `leading-tight` | `text-text-primary` |
| Page title (H1) | `text-3xl tracking-tight` | 600 | `leading-tight` | `text-text-primary` |
| Section heading (H2) | `text-2xl tracking-tight` | 600 | `leading-snug` | `text-text-primary` |
| Subheading (H3) | `text-lg` | 600 | `leading-snug` | `text-text-primary` |
| Lesson body | `text-base` | 400 | `leading-relaxed` | `text-text-secondary` |
| UI label, button | `text-sm` | 500 | `leading-5` | `text-text-primary` |
| Caption, metadata | `text-xs` | 400 | `leading-4` | `text-text-muted` |
| Code block | `text-sm font-mono` | 400 | `leading-6` | `text-text-primary` |
| Inline code | `text-[0.9em] font-mono` via the prose component | 500 | — | `text-text-primary` |
| Overline | `text-xs uppercase tracking-wider` | 600 | — | `text-text-muted` |

- Use `font-semibold` for emphasis, not `font-bold`
- Lesson prose max width `max-w-prose` (about 65 characters)
- Use `tabular-nums` for step counters, progress percentages, and line numbers
- Use at most 3 type sizes in one view

---

## Spacing and Shape

Tailwind's default scale only — no arbitrary values.

| Use | Value |
| --- | --- |
| Tight gaps (badges, icon and text) | `gap-1` / `gap-2` |
| Form and control gaps | `gap-3` |
| Inside a component | `gap-4` |
| Between components in a lesson | `gap-6` / `my-8` |
| Page sections | `py-12` to `py-20` |
| Card padding | `p-4` (compact), `p-6` (default) |
| Hero and feature blocks | `p-8` to `p-12` |

See [UI Rules](ui-rules.md) for component radii and shadow usage. Cards and buttons stay flat; shadows are reserved for overlays.

---

## Component Tokens

Use the token pairings in the Color Usage Guide above and the component recipes in [UI Rules](ui-rules.md).

**Logo mark:** Use the existing orange wolf asset, not a text glyph on an orange background.

---

## Motion

- Default: `transition-colors duration-150`
- Step and state changes in visualizations: `transition-all duration-200 ease-out`
- No motion longer than 300ms; no looping decorative motion inside lessons
- Every animation must respect `prefers-reduced-motion` (use `motion-safe:` or `motion-reduce:`)

---

## Interface Copy

Voice: **clear, encouraging, precise, calm.** Explain without talking down. Celebrate proportionally. Never blame the learner. Interface text follows these rules; lesson prose is written separately.

**Capitalization**
- Sentence case: buttons, helper text, messages, callouts, H3 and below
- Title case: page titles, modal titles, navigation items ("Learning Path", "Primitive vs Reference Values")
- "Coming soon" is always sentence case
- Buttons that name a page keep its title case ("Back to Learning Path")
- All caps only for overlines of 3 words or fewer and acronyms (`JS`, `API`)

**Rules**
- Buttons are verb + object, 2-4 words. Never "Submit", "OK", or "Click here"
- Status messages use past tense ("Progress saved", not "has been saved")
- Use numerals ("2 of 4 lessons complete")
- Errors follow: what failed, why, what to do. No blame, no codes
- Sentences stay under 14 words in UI text
- Icon-only buttons need an `aria-label`

**Standard strings**

| Where | Copy |
| --- | --- |
| Start a lesson | "Start lesson" |
| Continue | "Continue lesson" |
| Complete | "Mark lesson complete" |
| Completed | "Lesson complete" |
| Navigation | "Previous lesson" / "Next lesson" |
| Path progress | "2 of 4 lessons complete" |
| Future topic | "Coming soon" |
| Step player | "Previous step" / "Next step" / "Step 2 of 6" / "Play" / "Pause" |
| Playground | "Run code" / "Reset code" / "Output" |
| Playground, empty output | "No output yet. Run the code to see the result." |
| Playground instruction | Verb first: "Change the value of `b` and run again." |
| MCQ check | "Check answer" |
| Predict output | "Check prediction" / "Reveal output" |
| Connect nodes | "Check connections" — helper: "Select an item, then select what it connects to." |
| Review code | "Check review" — helper: "Select the lines you think are wrong." |
| Retry | "Try again" |
| Hint | "Show hint" / "Hint 1 of 2" / "Show explanation" |
| Correct | "Correct." + explanation |
| Incorrect | "Not quite." + explanation of the misconception |
| Partly right | "Almost. Check the highlighted items." |
| Empty search | "No lessons match your search. Try a different word." |

**Errors and system messages**

| Situation | Copy |
| --- | --- |
| Lesson fails to load | "Couldn't load this lesson. Check your connection and try again." |
| Exercise component crashes | "This exercise isn't working right now. Reload the page to try again." |
| Playground fails | "Couldn't run the code. Reset it and try again." |
| Missing or invalid lesson data | "This lesson isn't ready yet. Go back to the learning path." |
| Storage unavailable | "Couldn't save your progress. Your browser may be blocking storage. You can keep learning." |
| Lesson not found | "Lesson not found. It may have moved. Go to the learning path." |

---

## Invariants

- Never use hex values directly in components — use Tailwind utilities generated from the tokens above
- Never use raw Tailwind palette classes like `bg-orange-600` or `text-gray-500`
- Never create tokens that duplicate an existing one; add a token only when a real need appears
- Devlupen Orange `--color-accent` is the only brand accent; use `--color-accent-text` for readable orange text and focus
- Never convey meaning with color alone — pair it with an icon, label, or shape
- Never use `text-text-subtle` for text a learner must read
- Value and reference colors are used only in teaching visuals, never as general UI colors
- Libraries that cannot read CSS variables (Sandpack, Mermaid) get their theme from one theme file that resolves the token values; never retype hex values anywhere else
- Interface copy follows the capitalization and wording rules above; add new strings to this table when you add a feature
- Use the shared Manrope, Montserrat, and Geist Mono roles rather than system fonts as primary fonts
