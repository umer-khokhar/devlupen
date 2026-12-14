# Align high-priority project context docs

## Scope

Make targeted edits to five existing Markdown files under `context/`. Preserve the repo layout, app behavior, homepage and lesson content, curriculum, feature scope, and milestone order. No source, CSS, dependency, or configuration changes. Leave the lower-priority review findings out of this pass.

## Edits

1. **Gate the homepage CTA** — `context/build-plan.md`, `context/project-overview.md`.
   - Document the current “Explore a lesson” → `#lesson-preview` CTA and keep the existing homepage section links in the first milestone. Remove `/path` as a required milestone 01 destination. Don’t promote the starter docs as curriculum.
   - Put the eventual CTA switch in the existing path/content wiring milestone (07): switch only after the learning path URL is approved and the destination is reachable. Do not select a URL in this pass.

2. **Distinguish the starter scaffold from the curriculum architecture** — `context/architecture.md`, `context/build-plan.md`, `context/code-standards.md`, `context/project-overview.md`.
   - Document the current Fumadocs/MDX scaffold: `lib/source.ts` reads `content/docs/`, and `app/(docs)/[lang]/docs/[[...slug]]/page.tsx` is the localized starter route file. Describe the file path, not an assertion about the public default-locale URL. The scaffold is not a published curriculum.
   - Keep MDX as the planned lesson format. Mark public path and lesson URLs, curriculum locale policy, and whether to reuse the Fumadocs renderer/layout as open. Remove `/path` and `/learn/[...slug]` as implied commitments in the proposed folder tree and rendering flow; keep the rest of the tree and boundaries intact.
   - In milestone 02, assess the existing scaffold before implementing its sample lesson. Make Fumadocs-specific code block, routing, and theme integration guidance conditional on adoption. Keep generated output protected and preserve the existing requirement to ask before migration. No scaffold assessment or migration in this pass.

3. **Reconcile lesson UI requirements and token usage** — `context/ui-rules.md`, `context/ui-tokens.md`, `context/code-standards.md`.
   - Record the confirmed requirement: foundation lessons support light and dark, and new lesson UI is verified in both. The homepage already supports both and is unchanged. The existing lesson token values are a proposed **light** palette; dark values are not defined and the full aliases are not yet registered in `app/globals.css`. Plan dark values as shared semantic overrides, not component-level `dark:` variants. Do not define new colors, wire a theme toggle, or register tokens in this pass.
   - Let UI Rules own component appearance and behavior; let UI Tokens own values and utility names. Use `text-accent-text` for readable orange, `ring-accent-text` for focus, and `bg-button text-button-foreground` for primary actions. Keep `accent` for decorative highlights and fills such as progress. Preserve existing token values. Refer to the existing `value` and `reference` tokens rather than mandate conflicting teaching colors.
   - Keep cards and buttons flat, with shadows reserved for overlays per UI Rules. Remove or align conflicting card radius, shadow, and button recipes in UI Tokens instead of maintaining a second set of component rules.

## Verification

- Run `git diff --check -- context` and review the diff against the pre-edit working tree. Confirm this pass edits only the five Markdown files listed above and does not move files or change app code, CSS, or lesson content.
- Cross-read the edited sections: no CTA points to an unapproved or unbuilt route, the scaffold is never treated as the chosen curriculum renderer, and docs distinguish the two-theme requirement from the incomplete lesson palette. Confirm the UI recipes use the documented aliases and no longer prescribe card or button shadows.
- No build or browser test is needed for this documentation-only pass. Route approval, renderer selection, and dark palette design remain future work.
