import React, { useState } from 'react';
import { Check, Copy, Minus, Plus } from 'lucide-react';
import type { FaqItem, Lang, PageId, SpecTabItem } from '../types';
import { CornerBox } from './CornerBox';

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
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const handleCopy = () => {
    if (!activeTab) return;
    navigator.clipboard?.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <CornerBox className="my-5 bg-[var(--surface-card)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="bg-hatched flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:brightness-[0.98]"
      >
        <span className="text-[14.5px] font-medium text-[var(--text-primary)]">
          {title}
        </span>
        {open ? (
          <Minus className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
        ) : (
          <Plus className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
        )}
      </button>

      {open && (
        <div className="border-t border-[var(--line-structure)] px-4 pt-3 pb-4">
          <p className="mb-3 text-[13.5px] text-[var(--text-secondary)]">
            {subtitle}
          </p>

          <CornerBox className="overflow-hidden bg-[var(--surface-bg)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 pt-1.5">
              <div className="flex flex-wrap items-center gap-1">
                {tabs.map((tab) => {
                  const isActive = tab.id === activeTab?.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`cursor-pointer border-b-2 px-2.5 py-1.5 text-xs font-medium transition-colors ${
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
                className="absolute top-2.5 right-2.5 z-10 inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-2 py-1 text-[11px] text-[var(--text-secondary)] shadow-2xs hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{lang === 'zh' ? '复制文本' : 'Copy Text'}</span>
                  </>
                )}
              </button>
              <pre className="max-h-72 overflow-auto p-4 pr-24 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                <code>{activeTab?.code}</code>
              </pre>
            </div>
          </CornerBox>
        </div>
      )}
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
              className="bg-hatched flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left"
            >
              <span className="text-[14.5px] font-medium text-[var(--text-primary)]">
                {faq.question[lang]}
              </span>
              {isOpen ? (
                <Minus className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
              ) : (
                <Plus className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
              )}
            </button>
            {isOpen && (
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
            )}
          </CornerBox>
        );
      })}

      {/* Inline "Ask another question" bar matching Langfuse FAQ bottom box */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border border-[var(--line-structure)] bg-[var(--surface-card)] px-3 py-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={
            lang === 'zh'
              ? '还有其他关于 SuperAIDC 的问题？输入并提问...'
              : 'Ask another question about SuperAIDC...'
          }
          className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="cursor-pointer rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-elevated)] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {lang === 'zh' ? '提问' : 'Ask'}
        </button>
      </form>
    </div>
  );
};
