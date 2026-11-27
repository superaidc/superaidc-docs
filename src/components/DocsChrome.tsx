import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Languages,
  Menu,
  MessageSquare,
  Moon,
  Search,
  Send,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { GitHubIcon } from './CornerBox';
import {
  ANNOUNCEMENT,
  SEARCH_ENTRIES,
  SIDEBAR_GROUPS,
  TOP_TABS,
  answerAiQuestion,
} from '../data/content';
import type { Lang, PageId, TocItem } from '../types';

interface HeaderChromeProps {
  lang: Lang;
  onToggleLang: () => void;
  activePage: PageId;
  onSelectPage: (page: PageId, anchor?: string) => void;
  onOpenSearch: () => void;
  onOpenMobileNav: () => void;
}

export const HeaderChrome: React.FC<HeaderChromeProps> = ({
  lang,
  onToggleLang,
  activePage,
  onSelectPage,
  onOpenSearch,
  onOpenMobileNav,
}) => {
  const isZh = lang === 'zh';

  return (
    <header className="sticky top-0 z-40">
      {/* Top Announcement Bar matching Langfuse pure-black bar */}
      <div className="flex items-center justify-center bg-[var(--announcement-bg)] px-4 py-1.5 text-center text-[12.5px] text-[var(--announcement-text)]">
        <button
          type="button"
          onClick={() => onSelectPage('overview', 'benchmarks')}
          className="cursor-pointer truncate underline-offset-4 hover:underline"
        >
          {ANNOUNCEMENT[lang]}
        </button>
      </div>

      {/* Primary Navbar */}
      <div className="border-b border-[var(--line-structure)] bg-[var(--surface-chrome)]">
        <div className="mx-auto flex h-14 max-w-[1520px] items-center justify-between gap-3 px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label="Toggle navigation"
              className="inline-flex cursor-pointer items-center justify-center rounded border border-[var(--line-structure)] bg-[var(--surface-card)] p-1.5 text-[var(--text-secondary)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onSelectPage('overview')}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              {/* Geometric SuperAIDC 6-node routing mark */}
              <svg
                viewBox="0 0 28 28"
                className="h-6 w-6 shrink-0"
                aria-hidden="true"
              >
                <rect
                  x="1"
                  y="1"
                  width="26"
                  height="26"
                  rx="5"
                  fill="var(--cta-bg)"
                />
                <path
                  d="M7 9h6l2 5h6M7 19h6l2-5h6"
                  stroke="var(--cta-text)"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="7" cy="9" r="1.7" fill="#fef08a" />
                <circle cx="7" cy="19" r="1.7" fill="#818cf8" />
                <circle cx="21" cy="14" r="1.9" fill="#34d399" />
              </svg>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[16px] font-bold tracking-tight text-[var(--text-primary)]">
                  SuperAIDC
                </span>
                <span className="text-[13px] font-medium text-[var(--text-muted)]">
                  Docs
                </span>
              </div>
            </button>

            <span className="hidden items-center gap-1.5 rounded-full border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {isZh ? 'V5 实验室 · 旁路解耦' : 'V5 Lab · Bypass Ready'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Command Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex cursor-pointer items-center gap-6 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text-primary)]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {isZh ? '搜索文档...' : 'Search'}
                </span>
              </span>
              <kbd className="hidden rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-1 py-0.2 font-mono text-[10px] sm:inline">
                ⌘K
              </kbd>
            </button>

            {/* Bilingual Toggle (EN / 中文) */}
            <button
              type="button"
              onClick={onToggleLang}
              title={isZh ? 'Switch to English (L)' : '切换至中文 (L)'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-elevated)]"
            >
              <Languages className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{isZh ? '中文 / EN' : 'EN / 中文'}</span>
              <kbd className="hidden rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-1 font-mono text-[10px] text-[var(--text-muted)] md:inline">
                L
              </kbd>
            </button>

            {/* Primary CTA */}
            <a
              href="https://github.com/superaidc"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cta-text)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <kbd className="rounded bg-white/15 px-1 font-mono text-[10px] dark:bg-black/15">
                G
              </kbd>
            </a>

            {/* Secondary CTA */}
            <button
              type="button"
              onClick={() => onSelectPage('overview', 'get-started')}
              className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-elevated)] md:inline-flex"
            >
              <span>{isZh ? '快速部署' : 'Quickstart'}</span>
              <kbd className="rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-1 font-mono text-[10px] text-[var(--text-muted)]">
                Q
              </kbd>
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Section Tabs Bar matching Langfuse Docs | Integrations | Self Hosting ... */}
      <div className="border-b border-[var(--line-structure)] bg-[var(--surface-chrome)]">
        <div className="mx-auto flex max-w-[1520px] items-center gap-1 overflow-x-auto px-4 pt-1.5 lg:px-6">
          {TOP_TABS.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectPage(tab.id)}
                className={`relative -mb-px cursor-pointer whitespace-nowrap rounded-t-md px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'border border-b-0 border-[var(--line-structure)] bg-[var(--surface-bg)] text-[var(--text-primary)]'
                    : 'border border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

interface LeftSidebarProps {
  lang: Lang;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  activePage: PageId;
  activeAnchor?: string;
  onSelectPage: (page: PageId, anchor?: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  lang,
  theme,
  onToggleTheme,
  activePage,
  activeAnchor,
  onSelectPage,
  mobileOpen,
  onCloseMobile,
}) => {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[var(--surface-chrome)] px-3 py-4">
      <nav className="space-y-4 overflow-y-auto pr-1 text-[13px]">
        {SIDEBAR_GROUPS.map((group, gIdx) => {
          const isCollapsed = collapsed[gIdx] ?? false;
          return (
            <div key={gIdx}>
              <button
                type="button"
                onClick={() =>
                  setCollapsed((prev) => ({ ...prev, [gIdx]: !isCollapsed }))
                }
                className="mb-1.5 flex w-full cursor-pointer items-center justify-between px-2 text-left text-[12px] font-semibold tracking-wide text-[var(--text-primary)]"
              >
                <span>{group.title[lang]}</span>
                {isCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                )}
              </button>

              {!isCollapsed && (
                <ul className="space-y-0.5">
                  {group.items.map((item, iIdx) => {
                    const isActive =
                      activePage === item.id &&
                      (item.anchor ? activeAnchor === item.anchor : !activeAnchor);
                    return (
                      <li key={`${item.id}-${item.anchor ?? iIdx}`}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectPage(item.id, item.anchor);
                            onCloseMobile();
                          }}
                          className={`relative flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-left transition-colors ${
                            isActive
                              ? 'bg-hatched border border-[var(--line-structure)] font-medium text-[var(--text-primary)]'
                              : 'rounded text-[var(--text-secondary)] hover:bg-[var(--surface-card)]/60 hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {isActive && (
                            <>
                              <span className="pointer-events-none absolute -top-px -left-px h-1.5 w-1.5 border-t-[1.5px] border-l-[1.5px] border-[var(--corner-color)]" />
                              <span className="pointer-events-none absolute -top-px -right-px h-1.5 w-1.5 border-t-[1.5px] border-r-[1.5px] border-[var(--corner-color)]" />
                              <span className="pointer-events-none absolute -bottom-px -left-px h-1.5 w-1.5 border-b-[1.5px] border-l-[1.5px] border-[var(--corner-color)]" />
                              <span className="pointer-events-none absolute -bottom-px -right-px h-1.5 w-1.5 border-b-[1.5px] border-r-[1.5px] border-[var(--corner-color)]" />
                            </>
                          )}
                          <span className="truncate">{item.label[lang]}</span>
                          {item.badge && (
                            <span className="shrink-0 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-1 py-0.2 font-mono text-[10px] text-[var(--text-muted)]">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Theme Switcher matching Langfuse Left Sidebar footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[var(--line-structure)] pt-3">
        <span className="text-[12px] text-[var(--text-muted)]">
          {lang === 'zh' ? '主题外观' : 'Theme'}
        </span>
        <div className="inline-flex items-center rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] p-0.5">
          <button
            type="button"
            aria-label="Light mode"
            onClick={() => onToggleTheme('light')}
            className={`cursor-pointer rounded p-1 ${
              theme === 'light'
                ? 'bg-[var(--surface-chrome)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Dark mode"
            onClick={() => onToggleTheme('dark')}
            className={`cursor-pointer rounded p-1 ${
              theme === 'dark'
                ? 'bg-[var(--surface-chrome)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[252px] shrink-0 border-r border-[var(--line-structure)] bg-[var(--surface-chrome)] lg:block">
        <div className="sticky top-[123px] h-[calc(100vh-123px)]">
          {navContent}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full w-72 border-r border-[var(--line-structure)] bg-[var(--surface-chrome)] shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--line-structure)] px-4 py-3">
              <span className="font-semibold text-[var(--text-primary)]">
                SuperAIDC Docs
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="cursor-pointer rounded p-1 text-[var(--text-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="h-[calc(100%-49px)]">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
};

interface RightTocProps {
  lang: Lang;
  toc: TocItem[];
  activeTocId: string;
  onJumpSection: (id: string) => void;
  onOpenAsk: () => void;
}

export const RightToc: React.FC<RightTocProps> = ({
  lang,
  toc,
  activeTocId,
  onJumpSection,
  onOpenAsk,
}) => {
  const isZh = lang === 'zh';

  return (
    <aside className="hidden w-[236px] shrink-0 border-l border-[var(--line-structure)] bg-[var(--surface-chrome)] xl:block">
      <div className="sticky top-[123px] flex h-[calc(100vh-123px)] flex-col justify-between px-4 py-6">
        <div>
          <h4 className="mb-3 text-[12px] font-semibold text-[var(--text-primary)]">
            {isZh ? '本页目录' : 'On this page'}
          </h4>
          <ul className="space-y-1.5 border-l border-[var(--line-structure)] text-[12.5px]">
            {toc.map((item) => {
              const active = activeTocId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onJumpSection(item.id)}
                    className={`-ml-px block w-full cursor-pointer border-l-2 py-0.5 pl-3 text-left transition-colors ${
                      active
                        ? 'border-[var(--text-primary)] font-medium text-[var(--text-primary)]'
                        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label[lang]}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="border-t border-[var(--line-structure)] pt-4">
            <h4 className="mb-2 text-[12px] font-semibold text-[var(--text-primary)]">
              {isZh ? '快捷操作' : 'Actions'}
            </h4>
            <div className="space-y-1.5 text-[12.5px] text-[var(--text-muted)]">
              <a
                href="https://github.com/superaidc/.github"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-[var(--text-primary)]"
              >
                <span>
                  {isZh ? '查看组织手册 (ORG.md)' : 'View ORG.md on GitHub'}
                </span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://github.com/superaidc"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-[var(--text-primary)]"
              >
                <span>{isZh ? '访问 superaidc 组织' : 'Open superaidc org'}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--line-structure)] pt-3">
            <a
              href="https://github.com/superaidc"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenAsk}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cta-text)] shadow-sm transition-opacity hover:opacity-90"
            >
              <Sparkles className="h-3 w-3" />
              <span>{isZh ? '问 AI' : 'Ask AI'}</span>
              <kbd className="rounded bg-white/15 px-1 font-mono text-[10px] dark:bg-black/15">
                A
              </kbd>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

interface FloatingAskBarProps {
  lang: Lang;
  onOpenAsk: () => void;
}

export const FloatingAskBar: React.FC<FloatingAskBarProps> = ({
  lang,
  onOpenAsk,
}) => {
  return (
    <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-30 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-[var(--line-structure)] bg-[var(--surface-card)]/95 px-3 py-1.5 shadow-md backdrop-blur">
        <button
          type="button"
          onClick={onOpenAsk}
          className="flex w-52 cursor-pointer items-center gap-2 text-left text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] sm:w-64"
        >
          <MessageSquare className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {lang === 'zh' ? '向 SuperAIDC 助手提问...' : 'Ask a question...'}
          </span>
        </button>
        <kbd className="rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          A
        </kbd>
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded bg-[var(--cta-bg)] text-[var(--cta-text)] hover:opacity-90"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

interface SearchModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSelect: (pageId: PageId, anchor?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  lang,
  onClose,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = SEARCH_ENTRIES.filter((entry) => {
    if (!q) return true;
    return (
      entry.title.zh.toLowerCase().includes(q) ||
      entry.title.en.toLowerCase().includes(q) ||
      entry.snippet.zh.toLowerCase().includes(q) ||
      entry.snippet.en.toLowerCase().includes(q) ||
      entry.keywords.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[1px]">
      <div className="w-full max-w-xl overflow-hidden rounded-lg border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-[var(--line-structure)] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '搜索六层路由、FinOps、RSI G0–G6、检查点、红线...'
                : 'Search 6-layer engine, FinOps, RSI G0–G6, Checkpoints, redlines...'
            }
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded border border-[var(--line-structure)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 divide-y divide-[var(--line-structure)] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              {lang === 'zh' ? '未找到匹配条目' : 'No matching documentation found.'}
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.pageId, item.anchor);
                  onClose();
                }}
                className="flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--surface-chrome)]"
              >
                <div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {item.title[lang]}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {item.snippet[lang]}
                  </div>
                </div>
                <span className="shrink-0 rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  {item.category[lang]}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface AskModalProps {
  open: boolean;
  initialQuestion?: string;
  lang: Lang;
  onClose: () => void;
}

export const AskModal: React.FC<AskModalProps> = ({
  open,
  initialQuestion,
  lang,
  onClose,
}) => {
  const isZh = lang === 'zh';
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ q: string; a: string }[]>([]);

  useEffect(() => {
    if (open && initialQuestion) {
      setHistory((prev) => [
        ...prev,
        { q: initialQuestion, a: answerAiQuestion(initialQuestion, lang) },
      ]);
    }
  }, [open, initialQuestion, lang]);

  if (!open) return null;

  const send = (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setHistory((prev) => [
      ...prev,
      { q: trimmed, a: answerAiQuestion(trimmed, lang) },
    ]);
    setInput('');
  };

  const quickPrompts = isZh
    ? [
        '六层路由分别是哪六层？',
        'FinOps 如何导出 FOCUS 1.4？',
        'RSI 的 G0–G6 门禁是什么？',
        '什么是四大 HARD 红线？',
      ]
    : [
        'What are the six routing layers?',
        'How does FinOps export FOCUS 1.4?',
        'What are RSI G0–G6 gates?',
        'Explain the 4 HARD redlines',
      ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 backdrop-blur-[1px]">
      <div className="flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-lg border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-4 py-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {isZh ? 'SuperAIDC 体系问答助手' : 'Ask SuperAIDC Docs'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
          {history.length === 0 && (
            <div className="space-y-2.5">
              <p className="text-xs text-[var(--text-secondary)]">
                {isZh
                  ? '基于 superaidc/.github、aidc-lab、aidc-finops、aidc-rsi-poc 与 session-memory-poc 仓库真实文档回答：'
                  : 'Grounded in superaidc/.github, aidc-lab, aidc-finops, aidc-rsi-poc, and session-memory-poc:'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => send(qp)}
                    className="cursor-pointer rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-2.5 py-1 text-xs text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {history.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]">
                {item.q}
              </div>
              <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-bg)] px-3 py-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {item.a}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-2.5"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isZh ? '输入关于 SuperAIDC 的问题...' : 'Ask about SuperAIDC...'
            }
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex cursor-pointer items-center gap-1 rounded bg-[var(--cta-bg)] px-3 py-1.5 text-xs font-medium text-[var(--cta-text)] disabled:opacity-40"
          >
            <Send className="h-3 w-3" />
            <span>{isZh ? '发送' : 'Ask'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
