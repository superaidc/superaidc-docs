import React, { useEffect, useId, useRef, useState } from 'react';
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
import { useFocusTrap } from './useFocusTrap';
import {
  ANNOUNCEMENT,
  SEARCH_ENTRIES,
  SIDEBAR_GROUPS,
  TOP_TABS,
  answerAiQuestion,
} from '../data/content';
import type { Lang, PageId, TocItem } from '../types';

/** Shared control motion from the Task 3 tokens (color, surfaces, shadow, transform only). */
const CONTROL_TRANSITION =
  'transition-[color,background-color,border-color,box-shadow,transform] duration-[var(--motion-fast)]';

/** Standard interactive control: 32px target, control radius, shared motion. */
const CONTROL_BASE = `min-h-8 rounded-[var(--radius-control)] ${CONTROL_TRANSITION}`;

/** Product-facing capability labels (Task 2) shown in the header badge. */
const CAPABILITY_LABELS = TOP_TABS.filter(
  (tab) => tab.id !== 'overview' && tab.id !== 'api',
);

interface HeaderChromeProps {
  lang: Lang;
  onToggleLang: () => void;
  activePage: PageId;
  onSelectPage: (page: PageId, anchor?: string) => void;
  onOpenSearch: () => void;
  onOpenMobileNav: () => void;
  mobileNavOpen: boolean;
}

export const HeaderChrome: React.FC<HeaderChromeProps> = ({
  lang,
  onToggleLang,
  activePage,
  onSelectPage,
  onOpenSearch,
  onOpenMobileNav,
  mobileNavOpen,
}) => {
  const isZh = lang === 'zh';
  const capabilityBadge = CAPABILITY_LABELS.map((tab) => tab.label[lang]).join(' · ');

  return (
    <header className="sticky top-0 z-40">
      {/* Top Announcement Bar matching Langfuse pure-black bar */}
      <div className="flex items-center justify-center bg-[var(--announcement-bg)] px-4 py-0 text-center text-xs text-[var(--announcement-text)]">
        <button
          type="button"
          onClick={() => onSelectPage('overview', 'benchmarks')}
          className={`min-h-8 cursor-pointer truncate rounded-[var(--radius-control)] underline-offset-4 ${CONTROL_TRANSITION} hover:underline`}
        >
          {ANNOUNCEMENT[lang]}
        </button>
      </div>

      {/* Primary Navbar */}
      <div className="border-b border-[var(--line-structure)] bg-[var(--surface-chrome)]">
        <div className="mx-auto flex h-14 max-w-[1520px] items-center justify-between gap-3 px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label={isZh ? '打开导航菜单' : 'Open navigation menu'}
              aria-haspopup="dialog"
              aria-expanded={mobileNavOpen}
              className={`inline-flex min-w-8 cursor-pointer items-center justify-center border border-[var(--line-structure)] bg-[var(--surface-card)] p-1.5 text-[var(--text-secondary)] lg:hidden ${CONTROL_BASE} secondary-control`}
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onSelectPage('overview')}
              className="flex min-h-8 shrink-0 cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] text-left"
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

            {/* Capability strip: canonical product labels instead of port/version badges */}
            <span
              title={capabilityBadge}
              className="hidden min-w-0 items-center gap-1.5 rounded-full border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] xl:inline-flex"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-success)]" />
              <span className="truncate">{capabilityBadge}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Command Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={isZh ? '搜索文档' : 'Search documentation'}
              aria-haspopup="dialog"
              className={`inline-flex cursor-pointer items-center gap-6 border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs text-[var(--text-muted)] ${CONTROL_BASE} secondary-control`}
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
              className={`inline-flex cursor-pointer items-center gap-1.5 border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] ${CONTROL_BASE} secondary-control`}
            >
              <Languages className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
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
              className={`hidden items-center gap-1.5 bg-[var(--cta-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cta-text)] shadow-[var(--shadow-interactive)] sm:inline-flex ${CONTROL_BASE} hover:-translate-y-px hover:bg-[var(--text-secondary)]`}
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
              className={`hidden cursor-pointer items-center gap-1.5 border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] md:inline-flex ${CONTROL_BASE} secondary-control`}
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
        <div className="mx-auto flex max-w-[1520px] items-center gap-1 overflow-x-auto px-4 pt-1.5 pb-px lg:px-6">
          {TOP_TABS.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectPage(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative -mb-px min-h-8 shrink-0 cursor-pointer whitespace-nowrap rounded-t-[var(--radius-control)] border-b-2 px-3.5 py-2 text-[13px] leading-5 font-medium ${CONTROL_TRANSITION} ${
                  isActive
                    ? 'border-[var(--accent-primary)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-muted)] hover:border-[var(--line-strong)] hover:text-[var(--text-primary)]'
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
  activeTocId: string;
  onSelectPage: (page: PageId, anchor?: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  lang,
  theme,
  onToggleTheme,
  activePage,
  activeTocId,
  onSelectPage,
  mobileOpen,
  onCloseMobile,
}) => {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});
  const drawerRef = useRef<HTMLDivElement>(null);
  const isZh = lang === 'zh';
  const pageHasActiveAnchor = SIDEBAR_GROUPS.some((group) =>
    group.items.some(
      (item) => item.id === activePage && item.anchor === activeTocId,
    ),
  );

  // Mobile drawer shares the dialog focus boundary, Escape handling, and scroll lock.
  useFocusTrap(mobileOpen, drawerRef, onCloseMobile);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onCloseMobile();
    };
    if (desktop.matches) onCloseMobile();
    else desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [mobileOpen, onCloseMobile]);

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[var(--surface-chrome)] px-3 py-4">
      <nav className="space-y-4 overflow-y-auto pr-1 text-[13px]">
        {SIDEBAR_GROUPS.map((group, gIdx) => {
          const isCollapsed = collapsed[gIdx] ?? false;
          return (
            <div key={gIdx}>
              <button
                type="button"
                aria-expanded={!isCollapsed}
                onClick={() =>
                  setCollapsed((prev) => ({ ...prev, [gIdx]: !isCollapsed }))
                }
                className={`mb-1.5 flex min-h-8 w-full cursor-pointer items-center justify-between rounded-[var(--radius-control)] px-2 text-left text-[12px] font-semibold tracking-wide text-[var(--text-primary)] ${CONTROL_TRANSITION} hover:bg-[var(--surface-card)]/60`}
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
                      (item.anchor
                        ? activeTocId === item.anchor
                        : !pageHasActiveAnchor);
                    return (
                      <li key={`${item.id}-${item.anchor ?? iIdx}`}>
                        <button
                          type="button"
                          aria-current={
                            isActive ? (item.anchor ? 'location' : 'page') : undefined
                          }
                          onClick={() => {
                            onSelectPage(item.id, item.anchor);
                            onCloseMobile();
                          }}
                          className={`relative flex min-h-8 w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-control)] px-2.5 py-1.5 text-left ${CONTROL_TRANSITION} ${
                            isActive
                              ? 'bg-[var(--accent-soft)] font-medium text-[var(--text-primary)] before:pointer-events-none before:absolute before:top-1.5 before:bottom-1.5 before:left-0.5 before:w-0.5 before:rounded-full before:bg-[var(--accent-primary)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--surface-card)]/60 hover:text-[var(--text-primary)]'
                          }`}
                        >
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
        <div className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--line-structure)] bg-[var(--surface-card)] p-0.5">
          <button
            type="button"
            aria-label="Light mode"
            aria-pressed={theme === 'light'}
            onClick={() => onToggleTheme('light')}
            className={`min-h-8 min-w-8 cursor-pointer rounded-[var(--radius-control)] p-1 ${CONTROL_TRANSITION} ${
              theme === 'light'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Dark mode"
            aria-pressed={theme === 'dark'}
            onClick={() => onToggleTheme('dark')}
            className={`min-h-8 min-w-8 cursor-pointer rounded-[var(--radius-control)] p-1 ${CONTROL_TRANSITION} ${
              theme === 'dark'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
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
        {/* Sticky chrome follows the measured header and coarse-pointer target expansion. */}
        <div className="sticky top-[var(--sticky-header-offset)] h-[calc(100vh_-_var(--sticky-header-offset))]">
          {navContent}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="overlay-enter fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={isZh ? '导航菜单' : 'Navigation menu'}
            tabIndex={-1}
            className="panel-enter relative z-10 flex h-full w-72 shrink-0 flex-col border-r border-[var(--line-structure)] bg-[var(--surface-chrome)] shadow-[var(--shadow-floating)]"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-structure)] px-4 py-3">
              <span className="font-semibold text-[var(--text-primary)]">
                SuperAIDC Docs
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={isZh ? '关闭导航菜单' : 'Close navigation menu'}
                className={`inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-[var(--radius-control)] p-1 text-[var(--text-muted)] ${CONTROL_TRANSITION} hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{navContent}</div>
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
      <div className="sticky top-[var(--sticky-header-offset)] flex h-[calc(100vh_-_var(--sticky-header-offset))] flex-col justify-between px-4 py-6">
        {/* Negative margin + matching padding keeps the shared focus outline unclipped when the list scrolls;
            py-1 adds the same breathing room above the first and below the last entry. */}
        <div className="-mx-1 min-h-0 overflow-y-auto px-1 py-1">
          <h2 className="mb-3 text-[12px] font-semibold text-[var(--text-primary)]">
            {isZh ? '本页目录' : 'On this page'}
          </h2>
          <ul className="space-y-1.5 border-l border-[var(--line-structure)] text-xs">
            {toc.map((item) => {
              const active = activeTocId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={active ? 'location' : undefined}
                    onClick={() => onJumpSection(item.id)}
                    className={`-ml-px flex min-h-8 w-full cursor-pointer items-center rounded-r-[var(--radius-control)] border-l-2 py-0.5 pl-3 text-left ${CONTROL_TRANSITION} ${
                      active
                        ? 'border-[var(--accent-primary)] font-medium text-[var(--accent-primary)]'
                        : 'border-transparent text-[var(--text-muted)] hover:border-[var(--line-strong)] hover:text-[var(--text-primary)]'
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
            <h2 className="mb-2 text-[12px] font-semibold text-[var(--text-primary)]">
              {isZh ? '快捷操作' : 'Actions'}
            </h2>
            <div className="space-y-1 text-xs text-[var(--text-muted)]">
              <a
                href="https://github.com/superaidc/.github"
                target="_blank"
                rel="noreferrer"
                className={`flex min-h-8 items-center gap-1 rounded-[var(--radius-control)] ${CONTROL_TRANSITION} hover:text-[var(--text-primary)]`}
              >
                <span>
                  {isZh ? '查看组织手册 (ORG.md)' : 'View ORG.md on GitHub'}
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
              <a
                href="https://github.com/superaidc"
                target="_blank"
                rel="noreferrer"
                className={`flex min-h-8 items-center gap-1 rounded-[var(--radius-control)] ${CONTROL_TRANSITION} hover:text-[var(--text-primary)]`}
              >
                <span>{isZh ? '访问 superaidc 组织' : 'Open superaidc org'}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--line-structure)] pt-3">
            <a
              href="https://github.com/superaidc"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={`inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-[var(--text-muted)] ${CONTROL_TRANSITION} hover:text-[var(--text-primary)]`}
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenAsk}
              aria-haspopup="dialog"
              className={`inline-flex cursor-pointer items-center gap-1.5 bg-[var(--cta-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cta-text)] shadow-[var(--shadow-interactive)] ${CONTROL_BASE} hover:-translate-y-px hover:bg-[var(--text-secondary)]`}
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
      <div
        className={`pointer-events-auto flex items-center gap-2 rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)]/95 px-3 py-1.5 shadow-[var(--shadow-interactive)] backdrop-blur ${CONTROL_TRANSITION} hover:-translate-y-px`}
      >
        <button
          type="button"
          onClick={onOpenAsk}
          aria-haspopup="dialog"
          className={`flex min-h-8 w-52 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] text-left text-xs text-[var(--text-muted)] ${CONTROL_TRANSITION} hover:text-[var(--text-primary)] sm:w-64`}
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
          // 'auto' defers to the CSS scroll-behavior rules (instant under reduced motion).
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          className={`inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-[var(--radius-control)] bg-[var(--cta-bg)] text-[var(--cta-text)] ${CONTROL_TRANSITION} hover:bg-[var(--text-secondary)]`}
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
  const panelRef = useRef<HTMLDivElement>(null);
  const isZh = lang === 'zh';

  // Initial focus, Tab containment, Escape-to-close, scroll lock, and focus restoration.
  useFocusTrap(open, panelRef, onClose, inputRef);

  useEffect(() => {
    if (!open) setQuery('');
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
    <div className="overlay-enter fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[1px]">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={isZh ? '搜索文档' : 'Search documentation'}
        tabIndex={-1}
        className="panel-enter w-full max-w-xl overflow-hidden rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-[var(--shadow-floating)]"
      >
        <div className="flex items-center gap-2 border-b border-[var(--line-structure)] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229 && filtered[0]) {
                e.preventDefault();
                onSelect(filtered[0].pageId, filtered[0].anchor);
                onClose();
              }
            }}
            placeholder={
              isZh
                ? '搜索智能路由、成本智能、策略实验室、自适应记忆、接口红线...'
                : 'Search Intelligent Routing, Cost Intelligence, Policy Lab, Adaptive Memory, API redlines...'
            }
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? '关闭搜索 (ESC)' : 'Close search (ESC)'}
            className={`min-h-8 cursor-pointer rounded-[var(--radius-control)] border border-[var(--line-structure)] px-2 font-mono text-[10px] text-[var(--text-muted)] ${CONTROL_TRANSITION} secondary-control`}
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 divide-y divide-[var(--line-structure)] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              {isZh ? '未找到匹配条目' : 'No matching documentation found.'}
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
                className={`flex min-h-8 w-full cursor-pointer items-start justify-between gap-3 rounded-[var(--radius-control)] px-4 py-3 text-left ${CONTROL_TRANSITION} hover:bg-[var(--surface-chrome)]`}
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
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const handledQuestionRef = useRef<string | null>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  // Initial focus, Tab containment, Escape-to-close, scroll lock, and focus restoration.
  useFocusTrap(open, panelRef, onClose, inputRef);

  useEffect(() => {
    if (!open) {
      handledQuestionRef.current = null;
      return;
    }
    if (initialQuestion && handledQuestionRef.current !== initialQuestion) {
      handledQuestionRef.current = initialQuestion;
      setHistory((prev) => [
        ...prev,
        { q: initialQuestion, a: answerAiQuestion(initialQuestion, lang) },
      ]);
    }
  }, [open, initialQuestion, lang]);

  useEffect(() => {
    if (open && historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history.length, open]);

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
    <div className="overlay-enter fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 backdrop-blur-[1px]">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="panel-enter flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-[var(--shadow-floating)]"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-4 py-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
            <span
              id={titleId}
              className="text-sm font-semibold text-[var(--text-primary)]"
            >
              {isZh ? 'SuperAIDC 体系问答助手' : 'Ask SuperAIDC Docs'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? '关闭问答' : 'Close ask dialog'}
            className={`inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-[var(--radius-control)] p-1 text-[var(--text-muted)] ${CONTROL_TRANSITION} hover:bg-[var(--surface-elevated)] hover:text-[var(--text-primary)]`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={historyRef}
          className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-sm"
        >
          {history.length === 0 && (
            <div className="space-y-2.5">
              <p className="text-xs text-[var(--text-secondary)]">
                {isZh
                  ? '基于 SuperAIDC 产品能力与平台规范文档回答：'
                  : 'Grounded in SuperAIDC capability and platform documentation:'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => send(qp)}
                    className={`min-h-8 cursor-pointer rounded-[var(--radius-control)] border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-2.5 py-1 text-xs text-[var(--text-primary)] ${CONTROL_TRANSITION} secondary-control`}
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
              <div
                role="status"
                aria-live="polite"
                className="rounded border border-[var(--line-structure)] bg-[var(--surface-bg)] px-3 py-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]"
              >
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
          className="flex shrink-0 items-center gap-2 border-t border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-2.5"
        >
          <input
            ref={inputRef}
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
            className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-[var(--radius-control)] bg-[var(--cta-bg)] px-3 py-1.5 text-xs font-medium text-[var(--cta-text)] ${CONTROL_TRANSITION} hover:bg-[var(--text-secondary)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[var(--cta-bg)]`}
          >
            <Send className="h-3 w-3" />
            <span>{isZh ? '发送' : 'Ask'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
