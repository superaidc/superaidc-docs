import React, { useCallback, useEffect, useState } from 'react';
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
  const [activeAnchor, setActiveAnchor] = useState<string | undefined>(undefined);
  const [activeTocId, setActiveTocId] = useState<string>('hero');
  const [searchOpen, setSearchOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [askInitialQ, setAskInitialQ] = useState<string | undefined>(undefined);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('superaidc-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('superaidc-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const navigatePage = useCallback((page: PageId, anchor?: string) => {
    setActivePage(page);
    setActiveAnchor(anchor);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveTocId('hero');
    }
  }, []);

  // Scroll-spy for Right TOC
  useEffect(() => {
    const tocItems = PAGE_TOC[activePage];
    const handleScroll = () => {
      let current = tocItems[0]?.id ?? 'hero';
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 165) {
            current = item.id;
          }
        }
      }
      setActiveTocId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  // Global keyboard shortcuts matching Langfuse Docs (⌘K, L, A, Q, G, ESC)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setAskOpen(false);
        setMobileNavOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (inInput || e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 'l') {
        setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
      } else if (key === 'a') {
        e.preventDefault();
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
  }, [navigatePage]);

  const handleCopyMarkdown = () => {
    const md = buildPageMarkdown(activePage, lang);
    navigator.clipboard?.writeText(md);
  };

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)]">
      <HeaderChrome
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        activePage={activePage}
        onSelectPage={navigatePage}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <div className="mx-auto flex max-w-[1520px]">
        <LeftSidebar
          lang={lang}
          theme={theme}
          onToggleTheme={setTheme}
          activePage={activePage}
          activeAnchor={activeAnchor}
          onSelectPage={navigatePage}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="docs-grid-bg min-w-0 flex-1">
          <PageViews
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
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
