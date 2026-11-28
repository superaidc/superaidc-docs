import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import type { Lang } from '../types';
import { copyText } from '../lib/clipboard';

export interface TimelineStep {
  number: number;
  title: string;
  description: React.ReactNode;
  code?: string;
  callout?: React.ReactNode;
}

interface StepTimelineProps {
  steps: TimelineStep[];
  lang: Lang;
}

/** Copy feedback is only shown after the clipboard call has resolved. */
type CopyState = 'idle' | 'copied' | 'error';

const COPIED_RESET_MS = 1600;
const ERROR_RESET_MS = 1800;

/**
 * Numbered square-badge step list connected by a vertical left hairline guide,
 * matching Langfuse Docs' "Get started" 1-2-3 flow.
 */
export const StepTimeline: React.FC<StepTimelineProps> = ({ steps, lang }) => {
  const [copyFeedback, setCopyFeedback] = useState<{
    idx: number;
    state: CopyState;
  } | null>(null);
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

  const handleCopy = async (idx: number, text: string) => {
    const requestId = ++requestRef.current;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCopyFeedback(null);
    const ok = await copyText(text);
    if (requestId !== requestRef.current) return;
    const state: CopyState = ok ? 'copied' : 'error';
    setCopyFeedback({ idx, state });
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopyFeedback(null);
    }, state === 'error' ? ERROR_RESET_MS : COPIED_RESET_MS);
  };

  return (
    <div className="relative my-6 pl-9">
      {/* Vertical hairline guide */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-4 left-[13px] w-px bg-[var(--line-structure)]"
      />
      <div className="space-y-8">
        {steps.map((step, idx) => {
          const copyState: CopyState =
            copyFeedback?.idx === idx ? copyFeedback.state : 'idle';
          return (
            <div key={step.number} className="relative">
              {/* Numbered square badge */}
              <span className="absolute -left-9 top-0.5 flex h-7 w-7 items-center justify-center rounded border border-[var(--line-structure)] bg-[var(--surface-card)] font-mono text-xs font-semibold text-[var(--text-primary)] shadow-[var(--shadow-interactive)]">
                {step.number}
              </span>
              <h3 className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
                {step.title}
              </h3>
              <div className="mt-2 space-y-2.5 text-[15px] leading-7 text-[var(--text-secondary)]">
                {step.description}
              </div>
              {step.code && (
                <div className="relative mt-3 overflow-hidden rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)]">
                  <div className="flex items-center justify-between border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3.5 py-1.5">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      bash
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(idx, step.code!)}
                      aria-label={lang === 'zh' ? '复制' : 'Copy'}
                      className="inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-[var(--radius-control)] px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)] transition-colors duration-[var(--motion-fast)] secondary-control"
                    >
                      {copyState === 'copied' ? (
                        <Check className="h-3 w-3 text-[var(--status-success)]" />
                      ) : copyState === 'error' ? (
                        <AlertCircle className="h-3 w-3 text-[var(--status-danger)]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {/* Persistent live region (mounted in every state, like CopyPageButton
                          and the AccordionSpecs copy button) so assistive tech announces
                          the text change once the clipboard resolves. */}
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
                              ? '复制'
                              : 'Copy'}
                      </span>
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                    <code>{step.code}</code>
                  </pre>
                </div>
              )}
              {step.callout && <div className="mt-3">{step.callout}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
