import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, Minus, Plus } from 'lucide-react';
import type { FaqItem, Lang, PageId, SpecTabItem } from '../types';
import { copyText } from '../lib/clipboard';
import { CornerBox } from './CornerBox';

/**
 * Always-mounted accordion body. Content stays in the DOM so the Task 3
 * grid-rows transition can run; `visibility: hidden` keeps closed panels
 * out of the tab order without measuring DOM height.
 */
const AccordionPanel: React.FC<{ open: boolean; children: React.ReactNode }> = ({ open, children }) => (
  <div className={`accordion-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
    <div>{children}</div>
  </div>
);

/**
 * Plus rotates out while Minus rotates in. Tailwind v4's `rotate-*` utilities
 * set the CSS `rotate` property, so it must be listed beside `transform` in the
 * transition or the 180-degree turn snaps instead of animating.
 */
const AccordionIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <span
    aria-hidden="true"
    className="inline-grid h-4 w-4 shrink-0 place-items-center text-[var(--text-secondary)]"
  >
    <Plus
      className={`col-start-1 row-start-1 h-4 w-4 transition-[transform,rotate,opacity] duration-[var(--motion-base)] ease-[var(--ease-standard)] ${
        open ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'
      }`}
    />
    <Minus
      className={`col-start-1 row-start-1 h-4 w-4 transition-[transform,rotate,opacity] duration-[var(--motion-base)] ease-[var(--ease-standard)] ${
        open ? 'rotate-0 opacity-100' : '-rotate-180 opacity-0'
      }`}
    />
  </span>
);

/* Shared trigger: follows the frame's rounded top so the hatch never pokes out.
   border-radius is transitioned with the colors over the semantic --motion-base /
   --ease-standard tokens so TRIGGER_CLOSED's bottom corners animate alongside the
   panel's grid-template-rows collapse instead of snapping. The reduced-motion
   block in index.css (!important transition-duration) stays authoritative, and no
   overflow-hidden is used so the frame's corner accents are never clipped. */
const TRIGGER_BASE =
  'flex w-full cursor-pointer items-center justify-between rounded-t-[var(--radius-panel)] px-4 py-3 text-left transition-[color,background-color,border-color,outline-color,border-radius] duration-[var(--motion-base)] ease-[var(--ease-standard)] hover:bg-[var(--surface-chrome)]/55';

/* A closed trigger is the last visible element inside the frame, so it must also
   round its bottom corners; otherwise the hatch pokes past the rounded frame. */
const TRIGGER_CLOSED = 'rounded-b-[var(--radius-panel)]';

/** Copy feedback is only shown after the clipboard call has resolved. */
type CopyState = 'idle' | 'copied' | 'error';

const COPIED_RESET_MS = 1600;
const ERROR_RESET_MS = 1800;

interface AccordionSpecViewerProps {
  title: string;
  subtitle: string;
  tabs: SpecTabItem[];
  lang: Lang;
  defaultOpen?: boolean;
}

/**
 * Mirrors Langfuse Topics' "View default facet prompts" diagonal-hatched accordion
 * containing tabbed monospace specs + Copy Text button.
 */
export const AccordionSpecViewer: React.FC<AccordionSpecViewerProps> = ({
  title,
  subtitle,
  tabs,
  lang,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? '');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timerRef = useRef<number | null>(null);
  const requestRef = useRef(0);

  // A new copy supersedes the previous timer; unmount drops pending results.
  useEffect(
    () => () => {
      requestRef.current += 1;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    },
    [],
  );

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  // Return to idle: drop any pending reset timer and invalidate an in-flight copy
  // so its eventual result is ignored. Shared by handleCopy (a new copy supersedes
  // the previous one) and tab selection: the feedback belongs to the tab whose code
  // was copied, so a newly shown tab must start at idle rather than inherit the
  // previous tab's "Copied"/"Copy failed" state. Returns the new request id.
  const resetCopy = (): number => {
    requestRef.current += 1;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCopyState('idle');
    return requestRef.current;
  };

  const handleCopy = async () => {
    if (!activeTab) return;
    const requestId = resetCopy();
    const ok = await copyText(activeTab.code);
    if (requestId !== requestRef.current) return;
    setCopyState(ok ? 'copied' : 'error');
    timerRef.current = window.setTimeout(
      () => {
        timerRef.current = null;
        setCopyState('idle');
      },
      ok ? COPIED_RESET_MS : ERROR_RESET_MS,
    );
  };

  const handleSelectTab = (tabId: string) => {
    if (tabId === activeTabId) return;
    resetCopy();
    setActiveTabId(tabId);
  };

  return (
    <CornerBox className="my-5 bg-[var(--surface-card)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`bg-hatched ${TRIGGER_BASE} ${open ? '' : TRIGGER_CLOSED}`}
      >
        <span className="text-[14.5px] font-medium text-[var(--text-primary)]">
          {title}
        </span>
        <AccordionIcon open={open} />
      </button>

      <AccordionPanel open={open}>
        <div className="border-t border-[var(--line-structure)] px-4 pt-3 pb-4">
          <p className="mb-3 text-[13.5px] text-[var(--text-secondary)]">
            {subtitle}
          </p>

          <CornerBox className="overflow-hidden rounded-[var(--radius-panel)] bg-[var(--surface-bg)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 pt-1.5">
              <div className="flex flex-wrap items-center gap-1">
                {tabs.map((tab) => {
                  const isActive = tab.id === activeTab?.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTab(tab.id)}
                      aria-pressed={isActive}
                      className={`cursor-pointer border-b-2 px-2.5 py-1.5 text-xs font-medium transition-colors duration-[var(--motion-fast)] ${
                        isActive
                          ? 'border-[var(--text-primary)] text-[var(--text-primary)]'
                          : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
              <span className="hidden pb-1.5 font-mono text-[11px] text-[var(--text-muted)] sm:inline">
                {activeTab?.filename}
              </span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={handleCopy}
                title={lang === 'zh' ? '复制文本' : 'Copy Text'}
                className="absolute top-2.5 right-2.5 z-10 inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-control)] border border-[var(--line-structure)] bg-[var(--surface-card)] px-2 py-1 text-[11px] text-[var(--text-secondary)] shadow-2xs transition-colors duration-[var(--motion-fast)] hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
              >
                {copyState === 'copied' ? (
                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                ) : copyState === 'error' ? (
                  <AlertCircle className="h-3 w-3 text-rose-600 dark:text-rose-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {/* Persistent live region (mounted in every state, like CopyPageButton)
                    so assistive tech announces the text change once the clipboard resolves. */}
                <span role="status">
                  {copyState === 'copied'
                    ? lang === 'zh'
                      ? '已复制'
                      : 'Copied'
                    : copyState === 'error'
                      ? lang === 'zh'
                        ? '复制失败'
                        : 'Copy failed'
                      : lang === 'zh'
                        ? '复制文本'
                        : 'Copy Text'}
                </span>
              </button>
              <pre className="max-h-72 overflow-auto p-4 pr-24 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                <code>{activeTab?.code}</code>
              </pre>
            </div>
          </CornerBox>
        </div>
      </AccordionPanel>
    </CornerBox>
  );
};

interface FaqSectionProps {
  faqs: FaqItem[];
  lang: Lang;
  onNavigatePage: (page: PageId, anchor?: string) => void;
  onAskQuestion: (question: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs,
  lang,
  onNavigatePage,
  onAskQuestion,
}) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const [draft, setDraft] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q) return;
    onAskQuestion(q);
    setDraft('');
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <CornerBox key={faq.id} className="bg-[var(--surface-card)]">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className={`bg-hatched ${TRIGGER_BASE} ${isOpen ? '' : TRIGGER_CLOSED}`}
            >
              <span className="text-[14.5px] font-medium text-[var(--text-primary)]">
                {faq.question[lang]}
              </span>
              <AccordionIcon open={isOpen} />
            </button>
            <AccordionPanel open={isOpen}>
              <div className="border-t border-[var(--line-structure)] px-4 py-3.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                <p>{faq.answer[lang]}</p>
                {faq.links && faq.links.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-3 text-[13px]">
                    {faq.links.map((link, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => onNavigatePage(link.pageId, link.anchor)}
                        className="doc-link cursor-pointer"
                      >
                        {link.label[lang]} →
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </AccordionPanel>
          </CornerBox>
        );
      })}

      {/* Inline "Ask another question" bar matching Langfuse FAQ bottom box */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)] px-3 py-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label={
            lang === 'zh' ? '提出关于 SuperAIDC 的其他问题' : 'Ask another question about SuperAIDC'
          }
          placeholder={
            lang === 'zh'
              ? '还有其他关于 SuperAIDC 的问题？输入并提问...'
              : 'Ask another question about SuperAIDC...'
          }
          className="min-h-6 min-w-0 flex-1 bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="min-h-7 cursor-pointer rounded-[var(--radius-control)] border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors duration-[var(--motion-fast)] hover:bg-[var(--surface-elevated)] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {lang === 'zh' ? '提问' : 'Ask'}
        </button>
      </form>
    </div>
  );
};
