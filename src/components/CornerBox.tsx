import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  ChevronDown,
  Copy,
  Info,
} from 'lucide-react';
import type { Lang } from '../types';

export const GitHubIcon: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

interface CornerBoxProps {
  children: React.ReactNode;
  className?: string;
  hatched?: boolean;
}

/* Corner accents follow the panel radius; each sits 1px outside the border. */
const CORNER_BASE =
  'pointer-events-none absolute h-3 w-3 border-[var(--corner-color)]';

/**
 * Signature Langfuse corner-bracket frame: an L-shaped accent on every corner
 * of a rounded major panel.
 */
export const CornerBox: React.FC<CornerBoxProps> = ({
  children,
  className = '',
  hatched = false,
}) => {
  return (
    <div
      className={`relative rounded-[var(--radius-panel)] border border-[var(--line-structure)] ${
        hatched ? 'bg-hatched' : ''
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`${CORNER_BASE} -top-px -left-px rounded-tl-[var(--radius-panel)] border-t-[1.5px] border-l-[1.5px]`}
      />
      <span
        aria-hidden="true"
        className={`${CORNER_BASE} -top-px -right-px rounded-tr-[var(--radius-panel)] border-t-[1.5px] border-r-[1.5px]`}
      />
      <span
        aria-hidden="true"
        className={`${CORNER_BASE} -bottom-px -left-px rounded-bl-[var(--radius-panel)] border-b-[1.5px] border-l-[1.5px]`}
      />
      <span
        aria-hidden="true"
        className={`${CORNER_BASE} -bottom-px -right-px rounded-br-[var(--radius-panel)] border-b-[1.5px] border-r-[1.5px]`}
      />
      {children}
    </div>
  );
};

interface CalloutProps {
  variant: 'warning' | 'info';
  children: React.ReactNode;
  className?: string;
}

/**
 * Hatched & corner-accented Warning / Info callout matching Langfuse Docs.
 */
export const Callout: React.FC<CalloutProps> = ({
  variant,
  children,
  className = '',
}) => {
  return (
    <CornerBox
      hatched
      className={`my-5 px-4 py-3.5 text-sm leading-relaxed text-[var(--text-primary)] ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">
          {variant === 'warning' ? (
            <AlertTriangle className="h-4 w-4 text-[var(--status-warning)]" />
          ) : (
            <Info className="h-4 w-4 text-[var(--status-info)]" />
          )}
        </span>
        <div className="min-w-0 flex-1 space-y-1">{children}</div>
      </div>
    </CornerBox>
  );
};

/** Copy feedback is only shown after the clipboard call has resolved. */
type CopyState = 'idle' | 'copied' | 'error';

const FEEDBACK_RESET_MS = 1800;

interface CopyPageButtonProps {
  lang: Lang;
  onCopyMarkdown: () => Promise<boolean>;
  onOpenContracts: () => void;
}

export const CopyPageButton: React.FC<CopyPageButtonProps> = ({
  lang,
  onCopyMarkdown,
  onOpenContracts,
}) => {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);
  const requestRef = useRef(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  // The primary Copy-page button receives focus after a dropdown action, because
  // the focused menu item unmounts and would otherwise leave focus on <body>.
  const copyButtonRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const copyLabel =
    copyState === 'copied'
      ? lang === 'zh'
        ? '已复制'
        : 'Copied'
      : copyState === 'error'
        ? lang === 'zh'
          ? '复制失败'
          : 'Copy failed'
        : lang === 'zh'
          ? '复制页面'
          : 'Copy page';

  const handleCopy = async () => {
    const requestId = ++requestRef.current;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCopyState('idle');
    const ok = await onCopyMarkdown();
    if (requestId !== requestRef.current) return;
    setCopyState(ok ? 'copied' : 'error');
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopyState('idle');
    }, FEEDBACK_RESET_MS);
  };

  return (
    <div
      ref={rootRef}
      className="relative inline-flex items-center"
      onBlur={(e) => {
        if (open && e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <div className="inline-flex overflow-hidden rounded-[var(--radius-control)] border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-[var(--shadow-interactive)]">
        <button
          ref={copyButtonRef}
          type="button"
          onClick={handleCopy}
          aria-label={lang === 'zh' ? '复制页面' : 'Copy page'}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-[var(--motion-fast)] secondary-control"
        >
          {copyState === 'copied' ? (
            <Check className="h-3.5 w-3.5 text-[var(--status-success-text)]" />
          ) : copyState === 'error' ? (
            <AlertCircle className="h-3.5 w-3.5 text-[var(--status-danger)]" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>{copyLabel}</span>
        </button>
        <button
          ref={triggerRef}
          type="button"
          aria-label={lang === 'zh' ? '更多复制选项' : 'More copy options'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="min-h-8 cursor-pointer border-l border-[var(--line-structure)] px-1.5 py-1 text-[var(--text-muted)] transition-colors duration-[var(--motion-fast)] secondary-control"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
      <span role="status" className="sr-only">
        {copyLabel}
      </span>
      {/* Not a full ARIA menu pattern (no roving focus / arrow keys), so no menu
          roles are advertised; it behaves as an expanded toggle with buttons. */}
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute top-full right-0 z-30 mt-1.5 w-56 rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)] p-1 shadow-[var(--shadow-floating)]"
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              // Focus moves synchronously while the menu item is still mounted;
              // React then removes the dropdown and focus stays on the Copy button.
              copyButtonRef.current?.focus();
              handleCopy();
            }}
            className="flex min-h-8 w-full cursor-pointer items-center rounded-[var(--radius-control)] px-2.5 py-1.5 text-left text-xs text-[var(--text-secondary)] transition-colors duration-[var(--motion-fast)] secondary-control"
          >
            {lang === 'zh' ? '复制为 Markdown' : 'Copy as Markdown'}
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenContracts();
              setOpen(false);
            }}
            className="flex min-h-8 w-full cursor-pointer items-center rounded-[var(--radius-control)] px-2.5 py-1.5 text-left text-xs text-[var(--text-secondary)] transition-colors duration-[var(--motion-fast)] secondary-control"
          >
            {lang === 'zh' ? '查看平台规范' : 'View platform contracts'}
          </button>
        </div>
      )}
    </div>
  );
};

interface CornerTableProps {
  headers: string[];
  rows: React.ReactNode[][];
  className?: string;
}

export const CornerTable: React.FC<CornerTableProps> = ({
  headers,
  rows,
  className = '',
}) => {
  return (
    <CornerBox className={`my-5 overflow-x-auto bg-[var(--surface-card)] ${className}`}>
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-[var(--line-structure)] bg-[var(--surface-chrome)]">
            {headers.map((head, idx) => (
              <th
                key={idx}
                scope="col"
                className="px-4 py-3 font-semibold text-[var(--text-primary)]"
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line-structure)]">
          {rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="transition-colors duration-[var(--motion-fast)] hover:bg-[var(--surface-chrome)]/55"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 align-top leading-relaxed ${
                    cIdx === 0
                      ? 'font-medium text-[var(--text-primary)] whitespace-nowrap'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </CornerBox>
  );
};
