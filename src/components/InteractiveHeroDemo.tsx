import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { Lang, PageId } from '../types';

interface InteractiveHeroDemoProps {
  lang: Lang;
  onNavigatePage: (page: PageId) => void;
}

interface TraceScenario {
  id: string;
  name: string;
  timestamp: string;
  latency: string;
  pipelineMs: string;
  cost: string;
  tokens: string;
  input: { zh: string; en: string };
  output: { zh: string; en: string };
  tier: 'hardest' | 'smart' | 'cheap';
  alias: string;
  upstream: string;
  lane: string;
  score: number;
  gateAction: string;
  archiveJson: string;
  rawPayload: string;
}

const SCENARIOS: TraceScenario[] = [
  {
    id: 'plan-refactor',
    name: 'aidc-auto · plan-mode',
    timestamp: '2026-11-26 19:42:10.457',
    latency: '3.20s',
    pipelineMs: '38.4 ms',
    cost: '¥0.184',
    tokens: '31.4k tokens (99.1% cache)',
    input: {
      zh: '[Plan mode is active] 设计 PostgreSQL 16 月度分区的 FOCUS 1.4 导出一致性校验与跨期贷项凭证拒绝机制。',
      en: '[Plan mode is active] Design PostgreSQL 16 monthly partition consistency checks and unclosed-credit refusal for FOCUS 1.4 export.',
    },
    output: {
      zh: '已规划 finops.focus_export 强校验流水线：按 month × org × deployment × channel × currency 聚合，若检测到混合币种、未关联调用或未核销贷项凭证，立即以 exit code 2 fail-closed 退出。',
      en: 'Planned fail-closed finops.focus_export pipeline: aggregates by month × org × deployment × channel × currency and exits with code 2 on mixed currencies, pending correlations, or unclosed invoice credits.',
    },
    tier: 'hardest',
    alias: 'aidc-plan',
    upstream: 'xai/grok-4.7',
    lane: 'slow (sem=1/2, wait 0ms)',
    score: 91,
    gateAction: 'pass (G0–L6 clean)',
    archiveJson: `{
  "schema_version": "p4-1",
  "engine_mode": "auto",
  "request": { "kind": "messages", "client": "claude-code-2.1.267", "model_alias": "aidc-auto", "attempt_index": 0 },
  "decision": {
    "tier": "hardest", "applied_alias": "aidc-plan", "lane": "slow",
    "reason": "plan_mode_override", "pipeline_ms": 38.4,
    "layers": { "l1_plan_signal": true, "l2_score": 91, "l3_cache": "warm", "l5_trim": "disabled_preserve_30k_cache" }
  },
  "execution": { "provider": "xai/grok-4.7", "status": 200, "retries": 0 },
  "return": { "stop_reason": "end_turn", "quality_flags": [], "gate_action": "none" }
}`,
    rawPayload: `POST /v1/messages HTTP/1.1
x-aidc-route-mode: auto
{"model":"aidc-auto","max_tokens":4096,"system":[{"type":"text","text":"Plan mode is active...","cache_control":{"type":"ephemeral"}}]}`,
  },
  {
    id: 'p11-bugfix',
    name: 'aidc-auto · p11-bugfix',
    timestamp: '2026-11-26 20:08:14.112',
    latency: '1.85s',
    pipelineMs: '24.1 ms',
    cost: '¥0.019',
    tokens: '18.2k tokens (94.8% cache)',
    input: {
      zh: '修复 click #3818 Ctrl-C 中断处理并运行 pytest 回归测试集（30-turn 上限验证）。',
      en: 'Fix click #3818 Ctrl-C interrupt handling and run pytest regression suite (30-turn cap benchmark).',
    },
    output: {
      zh: 'L2 评分为 54（smart 区间），分派至 aidc-work (MiniMax-M3.1-Flash-Preview)。在 30-turn 内完成补丁并通过 1,982 项回归测试，成本仅为 all-plan（76 turns, ¥12.32）的 1/19.6。',
      en: 'L2 scored 54 (smart tier), routed to aidc-work (MiniMax-M3.1-Flash-Preview). Patched within 30 turns and passed all 1,982 regression tests at 1/19.6x cost of all-plan (76 turns, ¥12.32).',
    },
    tier: 'smart',
    alias: 'aidc-work',
    upstream: 'minimax/MiniMax-M3.1-Flash-Preview',
    lane: 'slow (sem=1/2, wait 0ms)',
    score: 54,
    gateAction: 'pass (verified)',
    archiveJson: `{
  "schema_version": "p4-1",
  "request": { "kind": "messages", "client": "opencode-2.3.0", "model_alias": "aidc-auto", "attempt_index": 0 },
  "decision": {
    "tier": "smart", "applied_alias": "aidc-work", "lane": "slow",
    "reason": "rules_v1_score_54", "pipeline_ms": 24.1,
    "layers": { "l2_score": 54, "l3_cache": "warm", "l4_lane": "slow", "l5_retrieval": "mcp_explicit" }
  },
  "billing": { "currency": "CNY", "savings_vs_plan": "94.9%" }
}`,
    rawPayload: `POST /v1/messages HTTP/1.1
{"model":"aidc-auto","tools":["bash","read_file","edit_file"],"messages":[{"role":"user","content":"Fix click #3818 Ctrl-C..."}]}`,
  },
  {
    id: 'fast-lookup',
    name: 'aidc-auto · fast-turn',
    timestamp: '2026-11-26 20:14:02.880',
    latency: '1.28s',
    pipelineMs: '9.6 ms',
    cost: '¥0.000',
    tokens: '2.1k tokens (free tier)',
    input: {
      zh: '总结 SessionCheckpoint v1 在 resume --repo-map 检测到 Git blob OID 不一致时的退出码。',
      en: 'Summarize exit code behavior when SessionCheckpoint v1 resume --repo-map detects a Git blob OID mismatch.',
    },
    output: {
      zh: 'L2 评分 14（< 20），直通 Fast 车道 aidc-fast (low reasoning)。当 Git commit/blob OID/SHA-256 不一致时剥离失效事实正文并标记 needs_review，返回退出码 2。',
      en: 'L2 scored 14 (< 20), routed via Fast lane to aidc-fast (low reasoning). Strips stale fact bodies as needs_review and exits with code 2.',
    },
    tier: 'cheap',
    alias: 'aidc-fast',
    upstream: 'openrouter/minimax/minimax-m3.1-flash:free',
    lane: 'fast (direct pass)',
    score: 14,
    gateAction: 'pass (p7 low reasoning)',
    archiveJson: `{
  "schema_version": "p4-1",
  "request": { "kind": "chat.completions", "client": "pi-1.6.0", "model_alias": "aidc-auto", "attempt_index": 0 },
  "decision": {
    "tier": "cheap", "applied_alias": "aidc-fast", "lane": "fast",
    "reason": "rules_v1_score_14", "pipeline_ms": 9.6,
    "layers": { "l2_reasoning_within_tier": "low", "l3_cache": "cold" }
  }
}`,
    rawPayload: `POST /v1/chat/completions HTTP/1.1
{"model":"aidc-auto","messages":[{"role":"user","content":"Summarize SessionCheckpoint v1 exit code..."}]}`,
  },
  {
    id: 'l6-escalate',
    name: 'aidc-auto · l6-escalate',
    timestamp: '2026-11-26 20:25:40.457',
    latency: '2.94s',
    pipelineMs: '40.67 ms',
    cost: '¥0.012',
    tokens: '11k tokens (2 attempts)',
    input: {
      zh: '复杂工具调用：解析多文件 diff 冲突并生成可验证的 SQL 迁移补丁。',
      en: 'Complex tool call: resolve multi-file diff conflict and emit verified SQL migration patch.',
    },
    output: {
      zh: 'Attempt 0 (aidc-fast) 触发 empty_output 质量门控；L6 自动执行 1 步升级 (aidc-fast → aidc-work)，Attempt 1 成功返回完整补丁，两次尝试独立写入归档。',
      en: 'Attempt 0 (aidc-fast) triggered empty_output gate; L6 auto-escalated 1 step (aidc-fast → aidc-work). Attempt 1 succeeded and both attempts archived independently.',
    },
    tier: 'smart',
    alias: 'aidc-work',
    upstream: 'minimax/MiniMax-M3.1-Flash-Preview',
    lane: 'escalated (fast → work)',
    score: 19,
    gateAction: 'escalated_from: aidc-fast (empty_output)',
    archiveJson: `{
  "schema_version": "p4-1",
  "request": { "kind": "messages", "model_alias": "aidc-auto", "attempt_index": 1 },
  "decision": {
    "tier": "smart", "applied_alias": "aidc-work",
    "escalated_from": "aidc-fast", "pipeline_ms": 40.67
  },
  "execution": { "retries": 1, "status": 200 },
  "return": { "quality_flags": ["attempt_0:empty_output"], "gate_trigger": "empty_output", "gate_action": "escalate_1_step" }
}`,
    rawPayload: `POST /v1/messages HTTP/1.1
{"model":"aidc-auto","stream":false,"messages":[{"role":"user","content":"Resolve multi-file diff conflict..."}]}`,
  },
];

type ModuleFilter = 'all' | 'engine' | 'finops' | 'rsi' | 'memory';

export const InteractiveHeroDemo: React.FC<InteractiveHeroDemoProps> = ({
  lang,
  onNavigatePage,
}) => {
  const isZh = lang === 'zh';
  const [heroMode, setHeroMode] = useState<'ecosystem' | 'trace'>('ecosystem');
  const [traceTab, setTraceTab] = useState<
    'preview' | 'layers' | 'archive' | 'cost'
  >('preview');
  const [formatMode, setFormatMode] = useState<'formatted' | 'raw'>('formatted');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    SCENARIOS[0].id
  );
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');
  const [visualMode, setVisualMode] = useState<'treemap' | 'scatter'>('treemap');
  const [onlyBypass, setOnlyBypass] = useState(false);

  const scenario =
    SCENARIOS.find((s) => s.id === selectedScenarioId) ?? SCENARIOS[0];

  const evidenceRows = [
    {
      module: 'engine' as ModuleFilter,
      repo: 'aidc-lab',
      trace: 'aidc-auto · L1–L6',
      summary: isZh
        ? '自动分层路由：成本降低 77%–91%（盲评 4.60 vs all-plan 4.57），缓存命中 89.3%'
        : 'Auto-tiered routing: 77%–91% savings (4.60 vs 4.57 blind score), 89.3% cache hit',
      metric: 'p95 40.67 ms',
      targetPage: 'engine' as PageId,
    },
    {
      module: 'finops' as ModuleFilter,
      repo: 'aidc-finops',
      trace: 'PG16 · FOCUS 1.4',
      summary: isZh
        ? '只读旁路账本（:8090）：4 类 fail-closed 成本口径、原币种对账、月结与 FOCUS 导出'
        : 'Read-only ledger (:8090): 4 fail-closed cost bases, CNY/USD reconciliation, FOCUS 1.4',
      metric: 'mig 001–015',
      targetPage: 'finops' as PageId,
    },
    {
      module: 'rsi' as ModuleFilter,
      repo: 'aidc-rsi-poc',
      trace: 'Brain · G0–G6',
      summary: isZh
        ? '外环五层解耦：G0–G6 门禁 + 24 组固化配对评估 + Mem0 user_id 隔离'
        : '5-layer decoupled outer loop: G0–G6 gates + 24 frozen paired tasks + Mem0 isolation',
      metric: '90/90 tests',
      targetPage: 'rsi' as PageId,
    },
    {
      module: 'memory' as ModuleFilter,
      repo: 'session-memory-poc',
      trace: 'Checkpoint v1 · MCP',
      summary: isZh
        ? 'claude-mem + Mem0 双轨旁路 + Git 校验跨端交接（Claude Code ↔ Pi 6 轮实测）'
        : 'claude-mem + Mem0 dual track + Git-verified handoff (Claude Code ↔ Pi 6 rounds)',
      metric: '60+43 checks',
      targetPage: 'memory' as PageId,
    },
  ].filter((r) => {
    if (onlyBypass && r.module === 'engine') return false;
    if (moduleFilter === 'all') return true;
    return r.module === moduleFilter;
  });

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-[0_6px_28px_rgba(0,0,0,0.05)]">
      {/* Top window switcher matching Langfuse Topics demo toggling between Trace & Topics LIVE */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
            SuperAIDC
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-emerald-700 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            LIVE
          </span>
          <span className="hidden items-center gap-1 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] sm:inline-flex">
            aidc-auto · V5
            <ChevronDown className="h-3 w-3 opacity-60" />
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setHeroMode('ecosystem')}
            className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
              heroMode === 'ecosystem'
                ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isZh ? '体系全景地图' : 'Ecosystem Map'}
          </button>
          <button
            type="button"
            onClick={() => setHeroMode('trace')}
            className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
              heroMode === 'trace'
                ? 'bg-[var(--cta-bg)] text-[var(--cta-text)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isZh ? '路由 Trace 追踪' : 'Routing Trace'}
          </button>
        </div>
      </div>

      {heroMode === 'ecosystem' ? (
        <div className="p-3.5 sm:p-4">
          {/* Facet filter pills & Visualize toggle matching Langfuse Topics UI */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[var(--text-muted)]">
                {isZh ? '维度' : 'Scope'}
              </span>
              {(
                [
                  ['all', isZh ? '全部体系' : 'All'],
                  ['engine', isZh ? '六层引擎' : 'L1–L6 Engine'],
                  ['finops', 'FinOps'],
                  ['rsi', 'RSI G0–G6'],
                  ['memory', isZh ? '会话记忆' : 'Memory'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setModuleFilter(key)}
                  className={`cursor-pointer rounded border px-2 py-0.5 font-medium transition-colors ${
                    moduleFilter === key
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-[var(--line-structure)] bg-[var(--surface-chrome)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1 rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] p-0.5">
                <button
                  type="button"
                  onClick={() => setVisualMode('treemap')}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium ${
                    visualMode === 'treemap'
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-2xs'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Treemap
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('scatter')}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium ${
                    visualMode === 'scatter'
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-2xs'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Scatter
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOnlyBypass((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[var(--text-secondary)]"
              >
                <span
                  className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                    onlyBypass
                      ? 'bg-indigo-600'
                      : 'bg-zinc-300 dark:bg-zinc-700'
                  }`}
                >
                  <span
                    className={`h-3 w-3 rounded-full bg-white transition-transform ${
                      onlyBypass ? 'translate-x-3' : 'translate-x-0'
                    }`}
                  />
                </span>
                <span>{isZh ? '仅看旁路' : 'Bypass only'}</span>
              </button>
            </div>
          </div>

          {visualMode === 'treemap' ? (
            /* Proportional Treemap layout modeled directly after Langfuse Topics screenshot */
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              {/* Primary large block: aidc-lab */}
              <button
                type="button"
                onClick={() => setModuleFilter('engine')}
                className={`group relative flex min-h-[158px] cursor-pointer flex-col justify-between rounded border p-3 text-left transition-all sm:col-span-5 ${
                  moduleFilter === 'engine'
                    ? 'ring-2 ring-indigo-500'
                    : 'hover:brightness-[0.98]'
                } border-indigo-200 bg-indigo-50/85 dark:border-indigo-900/60 dark:bg-indigo-950/35`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-indigo-200/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-950 dark:bg-indigo-900 dark:text-indigo-100">
                      aidc-lab · :4000
                    </span>
                    <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
                      L1 → L6
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                    {isZh
                      ? '六层路由引擎与双协议接入'
                      : 'Six-Layer Routing Engine & Dual Ingress'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {isZh
                      ? '规则分类 (<20 / 20–84 / ≥85)、Fast/Slow 双车道、L5 缓存证据保留、L6 自动升级'
                      : 'Rules v1 tiers, Fast/Slow lanes, cache preservation, L6 auto-escalation'}
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-mono text-lg font-bold text-indigo-900 dark:text-indigo-200">
                    -77%~91%
                  </span>
                  <span className="text-[11px] text-indigo-700 dark:text-indigo-300">
                    {isZh ? '盲评 4.60/5 · 缓存 89.3%' : '4.60/5 quality · 89.3% cache'}
                  </span>
                </div>
              </button>

              {/* Middle block: aidc-finops + LiteLLM */}
              <div className="grid grid-rows-2 gap-2 sm:col-span-4">
                <button
                  type="button"
                  onClick={() => setModuleFilter('finops')}
                  className={`flex cursor-pointer flex-col justify-between rounded border p-2.5 text-left transition-all ${
                    moduleFilter === 'finops'
                      ? 'ring-2 ring-amber-500'
                      : 'hover:brightness-[0.98]'
                  } border-amber-200 bg-amber-50/85 dark:border-amber-900/60 dark:bg-amber-950/30`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                      aidc-finops · :8090
                    </span>
                    <span className="font-mono text-[10px] text-amber-700 dark:text-amber-300">
                      PG 16 · FOCUS 1.4
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[var(--text-primary)]">
                      {isZh
                        ? '只读成本账本 · 4 口径原币对账'
                        : 'Read-only Ledger · 4 Cost Bases'}
                    </span>
                    <span className="font-mono text-sm font-bold text-amber-900 dark:text-amber-200">
                      15 mig
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setModuleFilter('memory')}
                  className={`flex cursor-pointer flex-col justify-between rounded border p-2.5 text-left transition-all ${
                    moduleFilter === 'memory'
                      ? 'ring-2 ring-sky-500'
                      : 'hover:brightness-[0.98]'
                  } border-sky-200 bg-sky-50/85 dark:border-sky-900/60 dark:bg-sky-950/30`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-sky-900 dark:text-sky-200">
                      session-memory-poc
                    </span>
                    <span className="font-mono text-[10px] text-sky-700 dark:text-sky-300">
                      MCP 2025-06-18
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[var(--text-primary)]">
                      {isZh
                        ? 'claude-mem + Mem0 + Git 校验检查点'
                        : 'Dual-Track + Git Checkpoints'}
                    </span>
                    <span className="font-mono text-sm font-bold text-sky-900 dark:text-sky-200">
                      6-round
                    </span>
                  </div>
                </button>
              </div>

              {/* Right column: aidc-rsi-poc + LiteLLM :4100 */}
              <div className="grid grid-rows-2 gap-2 sm:col-span-3">
                <button
                  type="button"
                  onClick={() => setModuleFilter('rsi')}
                  className={`flex cursor-pointer flex-col justify-between rounded border p-2.5 text-left transition-all ${
                    moduleFilter === 'rsi'
                      ? 'ring-2 ring-emerald-500'
                      : 'hover:brightness-[0.98]'
                  } border-emerald-200 bg-emerald-50/85 dark:border-emerald-900/60 dark:bg-emerald-950/30`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-emerald-900 dark:text-emerald-200">
                      aidc-rsi-poc
                    </span>
                    <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                      G0–G6
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[var(--text-primary)]">
                      {isZh ? '外环门控演进' : 'RSI Outer Loop'}
                    </span>
                    <span className="font-mono text-sm font-bold text-emerald-900 dark:text-emerald-200">
                      24 pairs
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('api')}
                  className="flex cursor-pointer flex-col justify-between rounded border border-zinc-300 bg-zinc-100/90 p-2.5 text-left transition-all hover:brightness-[0.98] dark:border-zinc-700 dark:bg-zinc-800/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                      LiteLLM · :4100
                    </span>
                    <ShieldCheck className="h-3.5 w-3.5 text-zinc-500" />
                  </div>
                  <div className="mt-1">
                    <span className="text-[11px] leading-snug text-[var(--text-secondary)]">
                      {isZh
                        ? '纯模型网关（严禁下沉路由/RSI）'
                        : 'Pure gateway (HARD redline)'}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            /* Scatter Plot View: Cost vs Quality across tiers (P4–P11 verified data) */
            <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-bg)] p-3">
              <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>
                  {isZh
                    ? '成本节约 vs 盲评质量散点分布（12 项任务双盲评 · P8–P11 Agentic 基准）'
                    : 'Cost Savings vs Blind Quality Scatter (12-task blind review · P8–P11 benchmarks)'}
                </span>
                <span className="font-mono">x: cost · y: quality (0–5)</span>
              </div>
              <svg viewBox="0 0 640 165" className="h-40 w-full">
                <line
                  x1="46"
                  y1="14"
                  x2="46"
                  y2="136"
                  stroke="var(--line-strong)"
                />
                <line
                  x1="46"
                  y1="136"
                  x2="610"
                  y2="136"
                  stroke="var(--line-strong)"
                />
                <text x="14" y="28" fill="var(--text-muted)" fontSize="10">
                  5.0
                </text>
                <text x="14" y="80" fill="var(--text-muted)" fontSize="10">
                  4.0
                </text>
                <text x="14" y="134" fill="var(--text-muted)" fontSize="10">
                  3.0
                </text>
                <text x="80" y="154" fill="var(--text-muted)" fontSize="10">
                  {isZh ? '低成本 (1x · -91%)' : 'Low cost (1x · -91%)'}
                </text>
                <text x="510" y="154" fill="var(--text-muted)" fontSize="10">
                  {isZh ? '全量 Plan (19.6x)' : 'All-plan (19.6x)'}
                </text>

                {/* aidc-auto sweet spot */}
                <circle
                  cx="128"
                  cy="36"
                  r="10"
                  fill="#fef08a"
                  stroke="#18181b"
                  strokeWidth="1.5"
                />
                <text
                  x="146"
                  y="34"
                  fill="var(--text-primary)"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  aidc-auto (4.60 / -77%..91%)
                </text>
                <text x="146" y="48" fill="var(--text-muted)" fontSize="10">
                  {isZh
                    ? 'P11 30-turn 全通 · 89.3% 缓存命中'
                    : 'P11 30-turn pass · 89.3% cache'}
                </text>

                {/* all-work */}
                <circle
                  cx="175"
                  cy="96"
                  r="7"
                  fill="#38bdf8"
                  opacity="0.85"
                />
                <text x="190" y="99" fill="var(--text-secondary)" fontSize="11">
                  all-work (3.70 blind · 1x base)
                </text>

                {/* all-plan */}
                <circle
                  cx="550"
                  cy="38"
                  r="8"
                  fill="#a78bfa"
                  opacity="0.85"
                />
                <text
                  x="536"
                  y="36"
                  textAnchor="end"
                  fill="var(--text-secondary)"
                  fontSize="11"
                >
                  all-plan (4.57 blind · 16.6x–19.6x cost)
                </text>
              </svg>
            </div>
          )}

          {/* Bottom evidence summary table matching Langfuse's trace list below treemap */}
          <div className="mt-3 overflow-hidden rounded border border-[var(--line-structure)]">
            <div className="flex items-center justify-between border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-muted)]">
              <span>
                {isZh
                  ? '组织模块与实时验证摘要（点击查看详情页）'
                  : 'SuperAIDC Repository & Evidence Summary (click to inspect)'}
              </span>
              <span className="font-mono">superaidc · 5 repos</span>
            </div>
            <div className="divide-y divide-[var(--line-structure)] text-xs">
              {evidenceRows.map((row) => (
                <button
                  key={row.repo}
                  type="button"
                  onClick={() => onNavigatePage(row.targetPage)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left transition-colors hover:bg-[var(--surface-chrome)]/60"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-[var(--text-primary)]">
                        {row.repo}
                      </span>
                      <span className="rounded bg-[var(--surface-chrome)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        {row.trace}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[12px] text-[var(--text-secondary)]">
                      {row.summary}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {row.metric}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* View B: Trace Inspector matching Langfuse concierge-turn trace frame */
        <div className="p-3.5 sm:p-4">
          {/* Scenario selector pills */}
          <div className="mb-3 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="mr-1 text-[var(--text-muted)]">
              {isZh ? '示例请求' : 'Sample Trace'}
            </span>
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedScenarioId(s.id)}
                className={`cursor-pointer rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  selectedScenarioId === s.id
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-[var(--line-structure)] bg-[var(--surface-chrome)] text-[var(--text-secondary)]'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-bg)] p-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                    <Activity className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-base font-semibold text-[var(--text-primary)]">
                    {scenario.name}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-[var(--text-muted)]">
                  <span>{scenario.timestamp}</span>
                  <span>engine: {scenario.pipelineMs}</span>
                  <span>e2e: {scenario.latency}</span>
                  <span className="underline decoration-dotted">
                    {scenario.cost}
                  </span>
                  <span className="underline decoration-dotted">
                    {scenario.tokens}
                  </span>
                </div>
              </div>
              <span className="rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                tier: {scenario.tier} → {scenario.alias}
              </span>
            </div>

            {/* Subtabs matching Preview | Metadata | Scores | Log View + Formatted | Raw */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-structure)] pb-2 text-xs">
              <div className="flex items-center gap-4">
                {(
                  [
                    ['preview', isZh ? '预览 Preview' : 'Preview'],
                    ['layers', isZh ? '六层决策 L1–L6' : 'L1–L6 Pipeline'],
                    ['archive', isZh ? '归档 Archive p4-1' : 'Archive p4-1'],
                    ['cost', isZh ? '质量与门控' : 'Gate & Quality'],
                  ] as const
                ).map(([tId, label]) => (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => setTraceTab(tId)}
                    className={`cursor-pointer border-b-2 pb-1 font-medium transition-colors ${
                      traceTab === tId
                        ? 'border-[var(--text-primary)] text-[var(--text-primary)]'
                        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="inline-flex rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setFormatMode('formatted')}
                  className={`cursor-pointer rounded px-2 py-0.5 ${
                    formatMode === 'formatted'
                      ? 'bg-[var(--surface-card)] font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Formatted
                </button>
                <button
                  type="button"
                  onClick={() => setFormatMode('raw')}
                  className={`cursor-pointer rounded px-2 py-0.5 ${
                    formatMode === 'raw'
                      ? 'bg-[var(--surface-card)] font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Raw
                </button>
              </div>
            </div>

            {formatMode === 'raw' ? (
              <pre className="mt-3 overflow-x-auto rounded border border-[var(--line-structure)] bg-[var(--surface-card)] p-3 text-[12px] leading-relaxed text-[var(--text-primary)]">
                <code>{scenario.rawPayload}</code>
              </pre>
            ) : traceTab === 'preview' ? (
              <div className="mt-3 space-y-3 text-xs">
                <div>
                  <div className="mb-1 font-semibold text-[var(--text-secondary)]">
                    Input ⌄
                  </div>
                  <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-3 py-2 text-[13px] text-[var(--text-primary)]">
                    {scenario.input[lang]}
                  </div>
                </div>
                <div>
                  <div className="mb-1 font-semibold text-[var(--text-secondary)]">
                    Output ⌄
                  </div>
                  <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-3 py-2 text-[13px] leading-relaxed text-[var(--text-primary)]">
                    {scenario.output[lang]}
                  </div>
                </div>
              </div>
            ) : traceTab === 'layers' ? (
              <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                {[
                  ['L1 Features', 'dual-protocol normalized · hint headers'],
                  [
                    'L2 Classifier',
                    `score=${scenario.score} → ${scenario.tier} (${scenario.alias})`,
                  ],
                  ['L3 Cache', 'warm prefix + cache_control preserved'],
                  ['L4 Dual-Lane', scenario.lane],
                  ['L5 Context', 'quantify + preserve 30k+ prompt cache'],
                  ['L6 Return Gate', scenario.gateAction],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-3 py-2"
                  >
                    <div className="font-mono font-semibold text-[var(--text-primary)]">
                      {k}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            ) : traceTab === 'archive' ? (
              <pre className="mt-3 overflow-x-auto rounded border border-[var(--line-structure)] bg-[var(--surface-card)] p-3 text-[11.5px] leading-relaxed text-[var(--text-primary)]">
                <code>{scenario.archiveJson}</code>
              </pre>
            ) : (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] p-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono font-semibold text-[var(--text-primary)]">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Upstream: {scenario.upstream}</span>
                  </div>
                  <div className="font-mono text-[var(--text-secondary)]">
                    Gate: {scenario.gateAction} · Archive: /data/archive/2026-11-26.jsonl
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigatePage('engine')}
                  className="cursor-pointer rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-2.5 py-1 font-medium text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]"
                >
                  {isZh ? '查看六层引擎详述 →' : 'Open Engine Docs →'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
