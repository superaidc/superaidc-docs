import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Lang } from '../types';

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

/**
 * Numbered square-badge step list connected by a vertical left hairline guide,
 * matching Langfuse Docs' "Get started" 1-2-3 flow.
 */
export const StepTimeline: React.FC<StepTimelineProps> = ({ steps, lang }) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (idx: number, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <div className="relative my-6 pl-9">
      {/* Vertical hairline guide */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-4 left-[13px] w-px bg-[var(--line-structure)]"
      />
      <div className="space-y-8">
        {steps.map((step, idx) => (
          <div key={step.number} className="relative">
            {/* Numbered square badge */}
            <span className="absolute -left-9 top-0.5 flex h-7 w-7 items-center justify-center rounded border border-[var(--line-structure)] bg-[var(--surface-card)] font-mono text-xs font-semibold text-[var(--text-primary)] shadow-2xs">
              {step.number}
            </span>
            <h3 className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
              {step.title}
            </h3>
            <div className="mt-2 space-y-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {step.description}
            </div>
            {step.code && (
              <div className="relative mt-3 overflow-hidden rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)]">
                <div className="flex items-center justify-between border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-1.5">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    bash
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(idx, step.code!)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--text-primary)]"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{lang === 'zh' ? '复制' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-3.5 text-[12.5px] leading-relaxed text-[var(--text-primary)]">
                  <code>{step.code}</code>
                </pre>
              </div>
            )}
            {step.callout && <div className="mt-3">{step.callout}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};
