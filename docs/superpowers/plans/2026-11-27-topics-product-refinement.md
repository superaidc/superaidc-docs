# SuperAIDC Topics Product Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move the intact repository into `superaidc-docs/` and deliver a mature, capability-led Topics documentation experience with precise shared visuals and restrained, accessible motion.

**Architecture:** Preserve the existing React 19 state-driven documentation shell and page IDs. Refine presentation through semantic CSS tokens, product-facing content, focused component changes, CSS/browser-native motion, and a small shared clipboard/focus utility layer; do not introduce a router or runtime dependency.

**Tech Stack:** React 19, TypeScript 7, Vite 8, Tailwind CSS 4, Lucide React, Node.js built-in test runner, browser automation for UI verification.

**Spec:** `docs/superpowers/specs/2026-11-27-topics-product-refinement-design.md`

## Global Constraints

- New repository root: `/Users/kabishou11/antigravity/superaidc-docs/`.
- Migrate `.git`, source, configuration, lockfile, README, `node_modules/`, and `dist/`; the outer directory becomes a container only.
- Remove port numbers, internal repository names, and deployment inventory from navigation, overview content, page titles, cards, and footer.
- Keep essential technical values only in executable Quickstart snippets and API contract examples.
- Use capability labels: Intelligent Routing, Cost Intelligence, Adaptive Memory, Policy Lab, Model Gateway.
- Preserve existing page IDs, navigation callbacks, bilingual content, themes, search, AI answers, and documentation behavior.
- Do not add a router, large animation library, new runtime dependency, unrelated refactor, worktree, commit, or remote push.
- Respect `prefers-reduced-motion`; browser verification is required before claiming UI completion.
- Run all task commands from `/Users/kabishou11/antigravity/superaidc-docs/` after Task 1.

## File Structure

- `src/index.css`: semantic visual/motion tokens, shared animation classes, focus and reduced-motion behavior.
- `src/data/content.ts`: product-facing navigation, metadata, search, FAQ, and AI copy; executable schemas remain technical.
- `tests/content.test.mjs`: Node built-in tests protecting product-facing terminology and required capability labels.
- `package.json`: add the dependency-free `test` script.
- `src/components/DocsChrome.tsx`: refined header/sidebars/TOC, responsive overlays, focus containment, and overlay motion hooks.
- `src/components/useFocusTrap.ts`: shared dialog/drawer focus containment, Escape handling, scroll lock, and focus restoration.
- `src/components/InteractiveHeroDemo.tsx`: capability-led Topics map, stable filtering, visible-only Live motion, and request-journey Trace playback.
- `src/components/PageViews.tsx`: product-facing body copy, consistent section composition, typed async copy callback, and page transitions.
- `src/components/ArchitectureSvg.tsx`: capability-led diagram labels without product-layer ports/repository inventory.
- `src/components/CornerBox.tsx`: refined frames/tables and honest asynchronous copy-page state.
- `src/components/AccordionSpecs.tsx`: smooth accessible accordion panels and clipboard result states.
- `src/components/StepTimeline.tsx`: consistent code presentation and clipboard result states.
- `src/lib/clipboard.ts`: shared `copyText(text): Promise<boolean>` result boundary.
- `src/App.tsx`: rAF-throttled scroll spy, async clipboard return value, and page-transition key.

---

### Task 1: Atomic Whole-Repository Migration

**Files:**
- Move every entry under `/Users/kabishou11/antigravity/` into `/Users/kabishou11/antigravity/superaidc-docs/`.
- Verify: `/Users/kabishou11/antigravity/superaidc-docs/.git/`, `package.json`, `package-lock.json`, `src/`, `node_modules/`, and `dist/`.

**Interfaces:**
- Consumes: the original Git root and approved destination.
- Produces: the new Git root used by every later task; no source API changes.

- [ ] **Step 1: Capture the pre-migration inventory and Git state**

Run:

```bash
node -e 'const fs=require("node:fs"); const p="/Users/kabishou11/antigravity"; console.log(JSON.stringify(fs.readdirSync(p).sort(),null,2))'
git -C /Users/kabishou11/antigravity status --short
git -C /Users/kabishou11/antigravity log -1 --oneline
```

Expected: the inventory includes `.git` and `.gitignore`; the latest commit is `ae26664`. The new design/plan documents may appear as untracked files and must remain so.

- [ ] **Step 2: Verify the destination is absent and no development server is running from the source**

Run:

```bash
test ! -e /Users/kabishou11/antigravity/superaidc-docs
ps -eo pid,args | grep '[v]ite.*antigravity' || true
```

Expected: the destination check succeeds. If a source Vite process is printed, stop only that identified process before continuing.

- [ ] **Step 3: Move with dotfile-safe enumeration and automatic rollback**

Run this complete script:

```bash
node <<'NODE'
const fs = require('node:fs');
const path = require('node:path');
const source = '/Users/kabishou11/antigravity';
const destination = path.join(source, 'superaidc-docs');
const before = fs.readdirSync(source).filter((name) => name !== 'superaidc-docs').sort();
fs.mkdirSync(destination);
const moved = [];
try {
  for (const name of before) {
    fs.renameSync(path.join(source, name), path.join(destination, name));
    moved.push(name);
  }
  const after = fs.readdirSync(destination).sort();
  if (JSON.stringify(before) !== JSON.stringify(after)) {
    throw new Error('Destination inventory differs from source inventory');
  }
  console.log(JSON.stringify({ moved: moved.sort(), destination }, null, 2));
} catch (error) {
  for (const name of moved.reverse()) {
    const target = path.join(source, name);
    if (!fs.existsSync(target)) fs.renameSync(path.join(destination, name), target);
  }
  if (fs.readdirSync(destination).length === 0) fs.rmdirSync(destination);
  throw error;
}
NODE
```

Expected: every original entry, including dotfiles, is reported inside the destination; the outer directory contains only `superaidc-docs`.

- [ ] **Step 4: Verify Git integrity and the baseline build**

Run:

```bash
git -C /Users/kabishou11/antigravity/superaidc-docs status --short
git -C /Users/kabishou11/antigravity/superaidc-docs log -1 --oneline
npm --prefix /Users/kabishou11/antigravity/superaidc-docs run build
```

Expected: Git history remains at `ae26664`, design/plan documents remain uncommitted, TypeScript and Vite both succeed, and no remote operation occurs.

---

### Task 2: Product-Facing Content with Dependency-Free Tests

**Files:**
- Create: `tests/content.test.mjs`
- Modify: `package.json`
- Modify: `src/data/content.ts`

**Interfaces:**
- Consumes: existing `BiText`, `PageId`, navigation, metadata, FAQ, search, and AI-answer exports.
- Produces: unchanged export names and callback behavior; visible product copy uses capability labels. `npm test` runs Node's built-in runner.

- [ ] **Step 1: Add the failing product-copy regression test**

Create `tests/content.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANNOUNCEMENT,
  MAIN_FAQS,
  PAGE_META,
  PAGE_TOC,
  SEARCH_ENTRIES,
  SIDEBAR_GROUPS,
  TOP_TABS,
} from '../src/data/content.ts';

const visibleSearchEntries = SEARCH_ENTRIES.map(({ keywords, ...entry }) => entry);
const productFacingCopy = JSON.stringify({
  ANNOUNCEMENT,
  TOP_TABS,
  SIDEBAR_GROUPS,
  PAGE_TOC,
  PAGE_META,
  MAIN_FAQS,
  SEARCH_ENTRIES: visibleSearchEntries,
});

test('product-facing content omits deployment inventory', () => {
  assert.doesNotMatch(
    productFacingCopy,
    /:(?:4000|4100|8090|37701)\b|\baidc-lab\b|\baidc-finops\b|\baidc-rsi-poc\b|\bsession-memory-poc\b|端口拓扑|port topology/i,
  );
});

test('primary page metadata uses approved capability names', () => {
  assert.equal(PAGE_META.engine.title.en, 'Intelligent Routing');
  assert.equal(PAGE_META.finops.title.en, 'Cost Intelligence');
  assert.equal(PAGE_META.memory.title.en, 'Adaptive Memory');
  assert.equal(PAGE_META.rsi.title.en, 'Policy Lab');
});
```

Add the script:

```bash
npm pkg set 'scripts.test=node --experimental-strip-types --test tests/content.test.mjs'
```

- [ ] **Step 2: Run the test and confirm the current copy fails**

Run: `npm test`

Expected: FAIL on current port numbers and internal repository names; this proves the test exercises the existing product-facing content.

- [ ] **Step 3: Replace presentation copy while preserving technical contracts**

Update `TOP_TABS`, `SIDEBAR_GROUPS`, `PAGE_TOC`, `PAGE_META`, `MAIN_FAQS`, visible `SEARCH_ENTRIES`, `ANNOUNCEMENT`, and `answerAiQuestion` using these canonical labels:

```ts
const PRODUCT_LABELS = {
  engine: { zh: '智能路由', en: 'Intelligent Routing' },
  finops: { zh: '成本智能', en: 'Cost Intelligence' },
  memory: { zh: '自适应记忆', en: 'Adaptive Memory' },
  rsi: { zh: '策略实验室', en: 'Policy Lab' },
  gateway: { zh: '模型网关', en: 'Model Gateway' },
} as const;
```

Keep `PRODUCT_LABELS` local to `content.ts` and use its values in the visible exports rather than exporting a second navigation model. Remove sidebar badge values that contain ports or internal version/deployment labels. Preserve `SEARCH_ENTRIES.keywords` so technical searches still find product pages. Rewrite AI answers to lead with capability names and omit port/repository inventory; do not alter the executable strings in `SPEC_TABS.code`.

Use this approved overview positioning:

```ts
overview: {
  title: { zh: '面向每一次 AI 请求的智能能力层', en: 'One intelligent layer for every AI request' },
  subtitle: {
    zh: '在质量、速度与成本之间为每次请求做出可验证的选择，并让成本、记忆与策略能力保持独立、可观测。',
    en: 'Route every request with the right balance of quality, speed, and cost while keeping supporting capabilities independent and observable.',
  },
}
```

Apply the same `breadcrumb` shape and existing page IDs; do not paste this fragment over other metadata fields.

- [ ] **Step 4: Run content tests and build**

Run: `npm test && npm run build`

Expected: both tests PASS, TypeScript accepts all existing content imports, and the production build succeeds.

---

### Task 3: Semantic Visual and Motion Foundation

**Files:**
- Modify: `src/index.css`

**Interfaces:**
- Consumes: existing surface/text/line variables and Tailwind arbitrary-value classes.
- Produces: shared `--accent-*`, `--status-*`, `--shadow-*`, `--motion-*`, `--ease-*` tokens and reusable `page-enter`, `overlay-enter`, `panel-enter`, `accordion-panel`, and `topics-enter` classes.

- [ ] **Step 1: Add semantic tokens without removing existing variables**

Add these tokens to `:root` and theme-specific surface values to `.dark`:

```css
:root {
  --accent-primary: #4f46e5;
  --accent-hover: #4338ca;
  --accent-soft: rgba(79, 70, 229, 0.08);
  --status-success: #10b981;
  --shadow-floating: 0 16px 42px rgba(24, 24, 27, 0.09);
  --shadow-interactive: 0 5px 16px rgba(24, 24, 27, 0.055);
  --radius-control: 6px;
  --radius-panel: 10px;
  --motion-fast: 140ms;
  --motion-base: 220ms;
  --motion-enter: 420ms;
  --ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
}

.dark {
  --accent-primary: #818cf8;
  --accent-hover: #a5b4fc;
  --accent-soft: rgba(129, 140, 248, 0.12);
  --status-success: #34d399;
  --shadow-floating: 0 18px 48px rgba(0, 0, 0, 0.34);
  --shadow-interactive: 0 6px 18px rgba(0, 0, 0, 0.22);
}
```

Set `--link-color` and `--link-hover` to the corresponding accent variables so links and active states share one accent.

- [ ] **Step 2: Add shared focus and motion classes**

Append:

```css
:where(a, button, input, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

.page-enter {
  animation: page-enter var(--motion-enter) var(--ease-enter) both;
}

.overlay-enter {
  animation: overlay-enter var(--motion-base) ease-out both;
}

.panel-enter {
  animation: panel-enter var(--motion-base) var(--ease-enter) both;
}

.topics-enter {
  animation: topics-enter var(--motion-enter) var(--ease-enter) both;
}

.accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows var(--motion-base) var(--ease-standard), visibility var(--motion-base);
}

.accordion-panel.is-open {
  grid-template-rows: 1fr;
  visibility: visible;
}

.accordion-panel > div {
  min-height: 0;
  overflow: hidden;
}

@keyframes page-enter {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes overlay-enter {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes panel-enter {
  from { opacity: 0; transform: translateY(8px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes topics-enter {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 3: Verify global CSS in both themes**

Run: `npm run build`

Expected: CSS compiles. In the browser, confirm light/dark surfaces retain readable contrast, focus outlines are visible, and emulating reduced motion removes smooth scrolling and entrance movement.

---

### Task 4: Refined Navigation and Accessible Overlays

**Files:**
- Create: `src/components/useFocusTrap.ts`
- Modify: `src/components/DocsChrome.tsx`

**Interfaces:**
- Consumes: existing HeaderChrome, LeftSidebar, RightToc, SearchModal, AskModal, and FloatingAskBar props.
- Produces: `useFocusTrap(open, containerRef, onClose, initialFocusRef?)`; existing public component prop signatures remain unchanged.

- [ ] **Step 1: Implement the shared focus boundary**

Create `src/components/useFocusTrap.ts`:

```ts
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

const FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useFocusTrap(
  open: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  initialFocusRef?: RefObject<HTMLElement | null>,
) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open || !containerRef.current) return;
    const container = containerRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusable = () => Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
    (initialFocusRef?.current ?? focusable()[0] ?? container).focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, containerRef, initialFocusRef]);
}
```

- [ ] **Step 2: Wire dialogs and the mobile drawer**

Give each Search/Ask panel `ref`, `role="dialog"`, `aria-modal="true"`, an accessible label, `tabIndex={-1}`, and `panel-enter`. Give each full-screen backdrop `overlay-enter`. Call `useFocusTrap` with the panel ref and existing close callback; Search passes `inputRef` as initial focus. Attach the same hook to the mobile drawer container. Keep backdrop click and existing Escape behavior consistent without double-firing.

Use the existing conditional mount behavior; only entrance motion is required. Do not add timeouts for exit animations.

- [ ] **Step 3: Refine chrome states and product naming**

Replace hard-coded port/version badges with the product-facing labels from Task 2. Standardize interactive controls with `min-h-8`, `rounded-[var(--radius-control)]`, `transition-[color,background-color,border-color,box-shadow,transform]`, and `duration-[var(--motion-fast)]`. Active top tabs use one bottom accent line; active sidebar items use `--accent-soft` plus a 2px inset indicator; right TOC uses the same accent.

Floating Ask and header GitHub actions receive `shadow-[var(--shadow-interactive)]`; hover transforms are limited to `-translate-y-px`. Keep all existing callbacks and shortcuts.

- [ ] **Step 4: Browser-check keyboard and responsive behavior**

Run: `npm run build` and open the development URL printed by Vite.

Expected: opening Search focuses its input; Tab and Shift+Tab remain inside; Escape closes and restores the trigger focus. Ask AI and the mobile drawer behave the same way. Background scrolling is locked while open and restored on close. At 390px width the drawer, header controls, and floating Ask bar do not overlap or create horizontal page scrolling.

---

### Task 5: Product-Led Topics Map and Trace Journey

**Files:**
- Modify: `src/components/InteractiveHeroDemo.tsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: existing `InteractiveHeroDemoProps`, `ModuleFilter`, `TraceScenario`, and `onNavigatePage` callback.
- Produces: unchanged component props; capability metadata is local to the component; scenario selection remains the single Trace data source.

- [ ] **Step 1: Replace deployment inventory with capability metadata**

Define local capability presentation:

```ts
type CapabilityId = Exclude<ModuleFilter, 'all'> | 'gateway';

const CAPABILITY_LABELS: Record<CapabilityId, { zh: string; en: string }> = {
  engine: { zh: '智能路由', en: 'Intelligent Routing' },
  finops: { zh: '成本智能', en: 'Cost Intelligence' },
  memory: { zh: '自适应记忆', en: 'Adaptive Memory' },
  rsi: { zh: '策略实验室', en: 'Policy Lab' },
  gateway: { zh: '模型网关', en: 'Model Gateway' },
};
```

Use these labels in tile headings, filters, evidence summaries, and navigation calls. Remove visible `:4000`, `:4100`, `:8090`, `:37701`, repository names, migration counts, and internal version labels from this component. Preserve technical payloads in `archiveJson` and `rawPayload` because they are API examples.

- [ ] **Step 2: Keep filtering spatially stable**

Add `data-muted` and `aria-pressed` to every capability tile:

```tsx
const isMuted = (id: CapabilityId) =>
  (moduleFilter !== 'all' && moduleFilter !== id) || (onlyBypass && id === 'engine');

// On each tile:
data-muted={isMuted('engine')}
aria-pressed={moduleFilter === 'engine'}
```

Add CSS:

```css
.topics-capability {
  transition: opacity var(--motion-base) var(--ease-standard),
    transform var(--motion-fast) var(--ease-standard),
    border-color var(--motion-fast) var(--ease-standard),
    box-shadow var(--motion-fast) var(--ease-standard);
}

.topics-capability:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-interactive);
}

.topics-capability[data-muted='true'] {
  opacity: 0.42;
}

.topics-capability[aria-pressed='true'] {
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 1px var(--accent-primary), var(--shadow-interactive);
}
```

Selecting Engine clears `onlyBypass` so the summary cannot become an accidental empty list. If `evidenceRows.length === 0`, render a bilingual empty-state row instead of an unlabeled blank container.

- [ ] **Step 3: Pause Live motion offscreen**

Add a root ref and visibility state:

```tsx
const rootRef = useRef<HTMLDivElement>(null);
const [isVisible, setIsVisible] = useState(true);

useEffect(() => {
  if (!rootRef.current) return;
  const observer = new IntersectionObserver(
    ([entry]) => setIsVisible(entry.isIntersecting),
    { threshold: 0.05 },
  );
  observer.observe(rootRef.current);
  return () => observer.disconnect();
}, []);
```

Attach `ref={rootRef}` and `data-visible={isVisible}` to the root. Add a subtle Live pulse whose `animation-play-state` is `paused` unless `[data-visible='true']`; the global reduced-motion rule remains authoritative. Do not animate the Trace route continuously.

- [ ] **Step 4: Play the request journey once per scenario**

Render an ordered journey with steps `Request received`, `Decision made`, `Quality verified`, and `Response returned`. Key the journey by `selectedScenarioId` so changing scenarios restarts one 420–650ms sequence. Use the selected scenario for decision alias, score, gate action, and output; do not create separate scenario-dependent labels.

```tsx
<ol key={scenario.id} className="trace-journey" aria-label={isZh ? '请求处理路径' : 'Request journey'}>
  {['Request received', 'Decision made', 'Quality verified', 'Response returned'].map((label, index) => (
    <li key={label} style={{ '--trace-index': index } as React.CSSProperties}>
      <span className="trace-step-dot" aria-hidden="true" />
      <span>{label}</span>
    </li>
  ))}
</ol>
```

Localize the four labels with `BiText` objects in implementation. CSS animates opacity/translate once using `calc(var(--trace-index) * 70ms)` delay. The existing Preview/Layers/Archive/Gate tabs and Formatted/Raw switch remain functional with a short opacity transition.

- [ ] **Step 5: Verify Topics interactions in the browser**

Run: `npm test && npm run build`.

Expected: no product-facing port/repository labels appear outside raw/archive examples; filters never reorder tiles; selecting a tile updates summary and pressed state; every scenario updates all Trace panels; Live animation pauses offscreen; reduced motion removes the journey and pulse without hiding content.

---

### Task 6: Shared Content Polish and Honest Feedback States

**Files:**
- Create: `src/lib/clipboard.ts`
- Modify: `src/App.tsx`
- Modify: `src/components/PageViews.tsx`
- Modify: `src/components/ArchitectureSvg.tsx`
- Modify: `src/components/CornerBox.tsx`
- Modify: `src/components/AccordionSpecs.tsx`
- Modify: `src/components/StepTimeline.tsx`

**Interfaces:**
- Consumes: existing page IDs, metadata, shared components, and clipboard calls.
- Produces: `copyText(text: string): Promise<boolean>`; `PageViewsProps.onCopyPageMarkdown` and `CopyPageButtonProps.onCopyMarkdown` return `Promise<boolean>`.

- [ ] **Step 1: Add the shared clipboard result boundary**

Create `src/lib/clipboard.ts`:

```ts
export async function copyText(text: string): Promise<boolean> {
  if (!navigator.clipboard?.writeText) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
```

In `App.tsx`, make `handleCopyMarkdown` async and return `copyText(buildPageMarkdown(activePage, lang))`. Update `PageViewsProps` and `CopyPageButtonProps` to `() => Promise<boolean>`.

- [ ] **Step 2: Make every copy state truthful**

Use `copyText` in `StepTimeline` and `AccordionSpecViewer`. Replace boolean `copied` state with `'idle' | 'copied' | 'error'`. Await the result before showing success; on failure show bilingual `复制失败` / `Copy failed` for 1800ms. Apply the same state model to `CopyPageButton` using its async callback. Clear prior timers on unmount so rapid navigation cannot set state after unmount.

- [ ] **Step 3: Apply accessible accordion transitions**

Add this local wrapper in `AccordionSpecs.tsx`:

```tsx
const AccordionPanel: React.FC<{ open: boolean; children: React.ReactNode }> = ({ open, children }) => (
  <div className={`accordion-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
    <div>{children}</div>
  </div>
);
```

In `AccordionSpecViewer`, replace the conditional outer panel at lines 56–113 with `<AccordionPanel open={open}>` and its matching closing tag; retain the existing subtitle, tabs, filename, copy control, and code element as its children. In `FaqSection`, replace each conditional answer at lines 163–181 with `<AccordionPanel open={isOpen}>` and retain the answer and links as children. Keeping content mounted lets the Task 3 grid-rows transition run; `visibility: hidden` prevents closed-panel focus. Retain `aria-expanded` on every trigger and rotate Plus/Minus through 180 degrees without measuring DOM height.

- [ ] **Step 4: Refine page composition and product-facing body copy**

In `PageViews.tsx`, standardize page sections with `mt-12 scroll-mt-32`, section headings with `text-[22px] font-semibold tracking-[-0.02em]`, and lead paragraphs with `mt-3 max-w-[72ch] text-[15px] leading-7`. Preserve existing section IDs. Remove visible ports/internal repository names from headings, prose, tables, cards, feedback, and footer except executable Quickstart snippets and the API contract section. Replace architecture/table button labels with the canonical capability names from Task 2.

In `ArchitectureSvg.tsx`, replace the top label with `Intelligent Routing → Model Gateway`, the three bypass cards with Cost Intelligence, Adaptive Memory, and Policy Lab, and remove port/repository inventory from text nodes. Preserve endpoint text in the diagram because it is an API contract example.

In `CornerBox.tsx`, use `--radius-panel` for major panels, `--radius-control` for controls, consistent 12–16px cell padding, and `hover:bg-[var(--surface-chrome)]/55` for rows. Rename `onJumpRepoMap` to `onOpenContracts` through both component interfaces and show `查看平台规范` / `View platform contracts`; keep the same API navigation destination.

- [ ] **Step 5: Add page transitions and rAF scroll-spy**

Pass `key={activePage}` to `PageViews` in `App.tsx` and add `page-enter` to its article. Replace direct scroll-handler work with one pending animation frame:

```ts
useEffect(() => {
  let frame = 0;
  const update = () => {
    frame = 0;
    const tocItems = PAGE_TOC[activePage];
    let current = tocItems[0]?.id ?? 'hero';
    for (const item of tocItems) {
      const element = document.getElementById(item.id);
      if (element && element.getBoundingClientRect().top <= 165) current = item.id;
    }
    setActiveTocId(current);
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
  return () => {
    window.removeEventListener('scroll', onScroll);
    if (frame) cancelAnimationFrame(frame);
  };
}, [activePage]);
```

- [ ] **Step 6: Run automated checks and focused browser checks**

Run: `npm test && npm run build`.

Expected: all checks pass. Browser-check both accordions, FAQ keyboard focus, all three copy components, page transitions, architecture labels, and API code exceptions. With clipboard permission denied or `navigator.clipboard` unavailable, every copy control reports failure rather than success.

---

### Task 7: Full Browser Regression and Delivery Verification

**Files:**
- Verify all modified files; only fix defects discovered by checks.
- Produce: final Git status and concrete build/browser results; no commit or push.

**Interfaces:**
- Consumes: the complete migrated application and all prior task interfaces.
- Produces: a verified static production build in `dist/` and an uncommitted working-tree summary for the user.

- [ ] **Step 1: Run final automated checks**

Run:

```bash
npm test
npm run build
git status --short
git log -1 --oneline
```

Expected: two content tests pass, TypeScript and Vite succeed, and history still includes `ae26664` without a new commit.

- [ ] **Step 2: Start the real app and inspect the golden path**

Start `npm run dev -- --host 127.0.0.1` in the background and use the exact URL printed by Vite. At `1440×1000`, visit every page via top tabs and previous/next cards. Confirm no product-facing port/repository inventory appears outside approved code/API exceptions, and inspect both Chinese and English in light and dark themes.

- [ ] **Step 3: Exercise every interactive flow**

Verify Topics filters, Treemap/Scatter, Ecosystem/Trace, all four scenarios, every Trace tab, Formatted/Raw, search selection, AI prompts, spec tabs, FAQ, all copy states, helpful votes, mobile TOC, and theme/language shortcuts. Confirm active TOC tracking during scrolling and correct focus restoration after every overlay.

- [ ] **Step 4: Verify responsive and reduced-motion behavior**

Repeat critical flows at `1024×768` and `390×844`. Emulate `prefers-reduced-motion: reduce` and confirm immediate state changes, no smooth scrolling, no pulses, and no hidden content. Confirm no horizontal page overflow, clipped controls, background-scroll leaks, or drawer/dialog focus escapes.

- [ ] **Step 5: Inspect runtime health and report evidence**

Check the browser console for errors and watch for obvious layout shifts or animation jank. Record the tested viewport/language/theme matrix, automated command results, and any check that could not be performed. Leave the development server available for user inspection unless the environment requires stopping it; report its actual local URL.
