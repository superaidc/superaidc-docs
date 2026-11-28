# SuperAIDC Topics Product Refinement Design

Date: 2026-11-27
Status: Approved

## Goal

Move the complete repository into `superaidc-docs/` and refine the entire documentation experience into a mature, capability-led Topics product. The visual direction combines precise technical documentation with restrained real-time feedback. Reading clarity takes priority over decorative motion.

## Approved Scope

- Migrate the complete repository, including `.git`, source, configuration, lockfile, README, `node_modules/`, and `dist/`, into `/Users/kabishou11/antigravity/superaidc-docs/`.
- Leave the outer `/Users/kabishou11/antigravity/` directory as a container only.
- Polish the shared visual system, navigation, overview Topics experience, Trace inspector, content components, responsive states, and motion across all pages.
- Remove port numbers, internal repository names, and similar engineering noise from navigation, overview content, page titles, cards, and footer.
- Preserve indispensable technical values in executable Quickstart snippets and API contract examples.
- Preserve the existing React state-based navigation, bilingual content, light/dark themes, search, AI panel, and documentation behavior.
- Do not add a router, a large animation dependency, remote services, unrelated refactors, commits, or pushes.

## Repository Migration

The destination is the new Git root. Before migration, verify that it does not exist and capture the repository status. Move every root entry into the destination without deleting or rewriting repository content. After migration, run Git status and log checks from the destination, then run the existing production build.

The migration must preserve all tracked history and existing untracked local dependencies/artifacts. Any active development server started before migration must be stopped before files are moved. Subsequent commands use absolute paths rooted at the destination.

## Information Architecture

Use product-capability language in product-facing UI:

| Internal concept | Product-facing label |
| --- | --- |
| Six-layer routing engine | Intelligent Routing |
| FinOps ledger | Cost Intelligence |
| Session memory | Adaptive Memory |
| RSI outer loop | Policy Lab |
| LiteLLM gateway | Model Gateway |

The overview explains user value, system state, and measurable outcomes before implementation detail. Technical identifiers remain available where required to execute commands or understand an API contract. Existing page identifiers and navigation state remain unchanged; this is a presentation-level renaming, not a routing migration.

## Visual System

Define semantic tokens for surfaces, text, borders, accents, shadows, radii, and motion. Both themes must use the same tokens. Maintain the restrained grid and corner details, but make their contrast and usage consistent.

- Use a clear type hierarchy for breadcrumbs, page titles, section titles, body copy, metadata, and code.
- Standardize control heights, horizontal padding, section spacing, table density, and card radii.
- Keep one dominant accent and reserve status colors for meaningful states.
- Use subtle elevation only for floating or interactive layers.
- Preserve readable line lengths and avoid introducing dashboard-style density into long-form content.

## Component Design

### Global navigation

Refine announcement, header, section tabs, left navigation, right table of contents, and mobile drawer. Active, hover, focus-visible, collapsed, and selected states must be consistent. Product-facing navigation uses capability names. Sticky offsets must match the actual header height.

### Topics overview

Keep the Ecosystem/Trace dual-view model. The ecosystem view presents capabilities, health, and outcomes rather than deployment inventory. Filters keep the layout stable: selected capabilities receive stronger border/state treatment while non-selected capabilities recede. The evidence summary remains available as a concise, clickable supporting list.

### Trace inspector

Organize each sample around a request journey: input, routing decision, quality gate, and verified response. Scenario changes update all dependent panels from the same selected scenario. Formatted/raw and detail tabs retain existing behavior with smoother state transitions. Avoid adding new fields solely to make the interface appear more technical.

### Shared content components

Unify section headings, tables, callouts, code blocks, accordions, feedback controls, previous/next cards, and footer spacing. Accordions gain measured or CSS-safe enter/exit transitions. Copy actions expose clear success states. Mobile layouts must not depend on horizontal page scrolling.

## Motion System

Use CSS and lightweight browser APIs; no animation library is required.

- Hover feedback: 120–160ms.
- Control and tab transitions: 180–240ms.
- First-load composition: approximately 420ms total with small stagger delays.
- Entrance displacement: 6–10px; avoid large slides and scaling.
- Page changes: subtle fade without delaying access to content.
- Topics filter changes: stable geometry with opacity, border, and status transitions.
- Trace path: one purposeful playback after scenario selection, not an indefinite route animation.
- Live status: subtle pulse only while the component is visible and motion is allowed.
- Modal/search/AI: backdrop fade with a small panel transform.
- Mobile navigation: short drawer transition with a fading overlay.

Animate primarily `transform` and `opacity`. Throttle scroll-derived updates with `requestAnimationFrame` where needed. Avoid continuous layout reads and writes in render loops.

## Accessibility and Reduced Motion

All interactive controls remain keyboard reachable and use semantic elements. Focus indicators must remain visible in both themes. Expanded controls expose accurate `aria-expanded` state, icon-only controls have accessible names, and dynamic copy/status feedback uses appropriate live announcements where needed.

Under `prefers-reduced-motion: reduce`, disable nonessential movement, pulses, staggered entrances, and smooth scrolling. State changes must remain immediately understandable without animation.

## State and Data Flow

`App` remains the owner of active page, language, theme, dialogs, and mobile navigation. `PageViews` retains page-local feedback and mobile TOC state. `InteractiveHeroDemo` owns its selected view, capability filter, scenario, detail tab, and format mode.

Product-facing labels are presentation data; existing page IDs and callback signatures remain stable. Scenario selection is the single source for Trace metadata, layer details, archive content, and quality status. Motion must react to state changes rather than introduce a second source of truth.

## Error Handling and Edge Cases

- Abort migration if the destination already exists or the source cannot be inspected safely.
- If migration validation fails, diagnose from the new absolute path before changing project configuration.
- Empty filter results must have a deliberate empty state rather than collapsing the overview unexpectedly.
- Long translated labels wrap or truncate without obscuring actions.
- Rapid scenario/tab switching must not leave stale timers or inconsistent selected states.
- Copy failures must not display a false success message; retain existing graceful behavior where clipboard access is unavailable.
- Dialogs and drawers must close consistently with Escape and must not leave the page obscured.
- Reduced-motion and offscreen states must not pause or alter actual navigation/data behavior.

## Verification

Run the existing TypeScript and production build after migration and after implementation. Use the real application in a browser for feature verification.

Cover:

1. Every documentation page and previous/next navigation.
2. Chinese/English switching and light/dark themes.
3. Topics filters, view switching, scenario selection, Trace tabs, and formatted/raw modes.
4. Search, AI panel, FAQ/spec accordions, copy actions, feedback, mobile TOC, and mobile drawer.
5. Keyboard shortcuts, Escape, visible focus, and reduced-motion behavior.
6. Desktop, tablet, and narrow mobile layouts.
7. Console errors, obvious layout shift, animation jank, and regressions in sticky navigation or scroll-spy behavior.

Do not report UI completion based only on type checking or a successful build; browser verification is required.

## Delivery Boundaries

The final repository remains rooted at `/Users/kabishou11/antigravity/superaidc-docs/`. No commit or remote push is included without an explicit user request. Report the migration result, implemented design changes, and concrete verification evidence, including any checks that could not be performed.
