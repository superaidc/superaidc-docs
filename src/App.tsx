import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AskModal,
  FloatingAskBar,
  HeaderChrome,
  LeftSidebar,
  RightToc,
  SearchModal,
} from './components/DocsChrome';
import { PageViews } from './components/PageViews';
import { PAGE_TOC, buildPageMarkdown } from './data/content';
import { copyText } from './lib/clipboard';
import type { Lang, PageId } from './types';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('superaidc-lang');
    return saved === 'en' ? 'en' : 'zh';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('superaidc-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [activeTocId, setActiveTocId] = useState<string>('hero');
  const [searchOpen, setSearchOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [askInitialQ, setAskInitialQ] = useState<string | undefined>(undefined);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const previousPageRef = useRef<PageId | null>(null);
  const navigationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem('superaidc-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('superaidc-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Every programmatic scroll uses `behavior: 'auto'` so the CSS `scroll-behavior`
  // rules govern the actual scroll (html: smooth; reduced motion: auto). An
  // explicit 'smooth' would override the reduced-motion preference.
  const navigatePage = useCallback((page: PageId, anchor?: string) => {
    if (navigationTimerRef.current !== null) {
      window.clearTimeout(navigationTimerRef.current);
      navigationTimerRef.current = null;
    }
    setActivePage(page);
    if (anchor) {
      setActiveTocId(anchor);
      navigationTimerRef.current = window.setTimeout(() => {
        navigationTimerRef.current = null;
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
          const heading = el.matches('h1,h2,h3')
            ? el
            : el.querySelector<HTMLElement>('h1,h2,h3');
          if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
          }
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setActiveTocId('hero');
    }
  }, []);

  useEffect(
    () => () => {
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
      }
    },
    [],
  );

  // Scroll-spy for Right TOC: at most one layout read per animation frame
  useEffect(() => {
    let frame = 0;
    const sectionOffset =
      Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          '--section-scroll-offset',
        ),
      ) || 136;
    const activationOffset = sectionOffset + 29;
    const update = () => {
      frame = 0;
      const tocItems = PAGE_TOC[activePage];
      let current = tocItems[0]?.id ?? 'hero';
      for (const item of tocItems) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= activationOffset) {
          current = item.id;
        }
      }
      setActiveTocId(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    const main = document.querySelector('main');
    if (main) resizeObserver.observe(main);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    update();
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [activePage]);

  useEffect(() => {
    const previousPage = previousPageRef.current;
    previousPageRef.current = activePage;
    // StrictMode double-invokes effects in dev; only focus on a real page change.
    if (previousPage === null || previousPage === activePage) return;
    const timer = window.setTimeout(() => {
      const heading = document.querySelector<HTMLElement>('main h1');
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [activePage]);

  // Global keyboard shortcuts matching Langfuse Docs (⌘K, L, A, Q, G). Escape is
  // not handled here: each overlay (search, ask, mobile drawer) closes itself via
  // its own focus-trap Escape handler, so an App-level duplicate is unnecessary.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (searchOpen) {
          setSearchOpen(false);
        } else {
          setAskOpen(false);
          setMobileNavOpen(false);
          setSearchOpen(true);
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (inInput || e.metaKey || e.ctrlKey || e.altKey) return;
      if (searchOpen || askOpen || mobileNavOpen) return;

      const key = e.key.toLowerCase();
      if (key === 'l') {
        setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
      } else if (key === 'a') {
        e.preventDefault();
        setSearchOpen(false);
        setMobileNavOpen(false);
        setAskInitialQ(undefined);
        setAskOpen(true);
      } else if (key === 'q') {
        navigatePage('overview', 'get-started');
      } else if (key === 'g') {
        window.open('https://github.com/superaidc', '_blank', 'noreferrer');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigatePage, searchOpen, askOpen, mobileNavOpen]);

  const handleCopyMarkdown = (): Promise<boolean> =>
    copyText(buildPageMarkdown(activePage, lang));

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)]">
      <HeaderChrome
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        activePage={activePage}
        onSelectPage={navigatePage}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
        mobileNavOpen={mobileNavOpen}
      />

      <div className="mx-auto flex max-w-[1520px]">
        <LeftSidebar
          lang={lang}
          theme={theme}
          onToggleTheme={setTheme}
          activePage={activePage}
          activeTocId={activeTocId}
          onSelectPage={navigatePage}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="docs-grid-bg min-w-0 flex-1">
          <PageViews
            key={activePage}
            lang={lang}
            pageId={activePage}
            onNavigatePage={navigatePage}
            onCopyPageMarkdown={handleCopyMarkdown}
            onAskQuestion={(q) => {
              setAskInitialQ(q);
              setAskOpen(true);
            }}
          />
        </main>

        <RightToc
          lang={lang}
          toc={PAGE_TOC[activePage]}
          activeTocId={activeTocId}
          onJumpSection={(id) => {
            if (navigationTimerRef.current !== null) {
              window.clearTimeout(navigationTimerRef.current);
              navigationTimerRef.current = null;
            }
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
          }}
          onOpenAsk={() => {
            setAskInitialQ(undefined);
            setAskOpen(true);
          }}
        />
      </div>

      <FloatingAskBar
        lang={lang}
        onOpenAsk={() => {
          setAskInitialQ(undefined);
          setAskOpen(true);
        }}
      />

      <SearchModal
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelect={navigatePage}
      />

      <AskModal
        open={askOpen}
        initialQuestion={askInitialQ}
        lang={lang}
        onClose={() => setAskOpen(false)}
      />
    </div>
  );
};

export default App;
