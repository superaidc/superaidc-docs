import React, { useState } from 'react';
import { AlertTriangle, Check, ChevronDown, Copy, Info } from 'lucide-react';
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

/**
 * Signature Langfuse 90-degree L-shaped corner bracket frame.
 */
export const CornerBox: React.FC<CornerBoxProps> = ({
  children,
  className = '',
  hatched = false,
}) => {
  return (
    <div
      className={`relative border border-[var(--line-structure)] ${
        hatched ? 'bg-hatched' : ''
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t-[1.5px] border-l-[1.5px] border-[var(--corner-color)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px h-2 w-2 border-t-[1.5px] border-r-[1.5px] border-[var(--corner-color)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-2 w-2 border-b-[1.5px] border-l-[1.5px] border-[var(--corner-color)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-2 w-2 border-b-[1.5px] border-r-[1.5px] border-[var(--corner-color)]"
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
 * Hatched & corner-bracketed Warning / Info callout matching Langfuse Docs.
 */
export const Callout: React.FC<CalloutProps> = ({
  variant,
  children,
  className = '',
}) => {
  return (
    <CornerBox
      hatched
      className={`my-5 px-4 py-3.5 text-[14.5px] leading-relaxed text-[var(--text-primary)] ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">
          {variant === 'warning' ? (
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          ) : (
            <Info className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          )}
        </span>
        <div className="min-w-0 flex-1 space-y-1">{children}</div>
      </div>
    </CornerBox>
  );
};

interface CopyPageButtonProps {
  lang: Lang;
  onCopyMarkdown: () => void;
  onJumpRepoMap: () => void;
}

export const CopyPageButton: React.FC<CopyPageButtonProps> = ({
  lang,
  onCopyMarkdown,
  onJumpRepoMap,
}) => {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCopy = () => {
    onCopyMarkdown();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative inline-flex items-center">
      <div className="inline-flex overflow-hidden rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-2xs">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>
            {copied
              ? lang === 'zh'
                ? '已复制'
                : 'Copied'
              : lang === 'zh'
                ? '复制页面'
                : 'Copy page'}
          </span>
        </button>
        <button
          type="button"
          aria-label="More copy options"
          onClick={() => setOpen((v) => !v)}
          className="cursor-pointer border-l border-[var(--line-structure)] px-1.5 py-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute top-full right-0 z-30 mt-1.5 w-48 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] p-1 shadow-lg"
        >
          <button
            type="button"
            onClick={() => {
              handleCopy();
              setOpen(false);
            }}
            className="flex w-full cursor-pointer items-center rounded px-2.5 py-1.5 text-left text-xs text-[var(--text-secondary)] hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
          >
            {lang === 'zh' ? '复制为 Markdown' : 'Copy as Markdown'}
          </button>
          <button
            type="button"
            onClick={() => {
              onJumpRepoMap();
              setOpen(false);
            }}
            className="flex w-full cursor-pointer items-center rounded px-2.5 py-1.5 text-left text-xs text-[var(--text-secondary)] hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
          >
            {lang === 'zh' ? '查看组织仓库与红线' : 'View Org Repo Map & Redlines'}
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
      <table className="w-full border-collapse text-left text-[13.5px]">
        <thead>
          <tr className="border-b border-[var(--line-structure)] bg-[var(--surface-chrome)]">
            {headers.map((head, idx) => (
              <th
                key={idx}
                className="px-4 py-2.5 font-semibold text-[var(--text-primary)]"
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
              className="transition-colors hover:bg-[var(--surface-chrome)]/45"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-2.5 align-top leading-relaxed ${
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
