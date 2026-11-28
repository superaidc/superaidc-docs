import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { BiText, Lang, PageId } from '../types';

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
type CapabilityId = Exclude<ModuleFilter, 'all'> | 'gateway';

/* Product-facing capability names (presentation only; page IDs stay unchanged) */
const CAPABILITY_LABELS: Record<CapabilityId, BiText> = {
  engine: { zh: '智能路由', en: 'Intelligent Routing' },
  finops: { zh: '成本智能', en: 'Cost Intelligence' },
  memory: { zh: '自适应记忆', en: 'Adaptive Memory' },
  rsi: { zh: '策略实验室', en: 'Policy Lab' },
  gateway: { zh: '模型网关', en: 'Model Gateway' },
};

const FILTER_OPTIONS: { id: ModuleFilter; label: BiText }[] = [
  { id: 'all', label: { zh: '全部能力', en: 'All' } },
  { id: 'engine', label: CAPABILITY_LABELS.engine },
  { id: 'finops', label: CAPABILITY_LABELS.finops },
  { id: 'rsi', label: CAPABILITY_LABELS.rsi },
  { id: 'memory', label: CAPABILITY_LABELS.memory },
];

/* Static tints and copy keep every tile in a fixed position; only state changes. */
const TILE_TINT: Record<CapabilityId, string> = {
  engine:
    'border-indigo-200 bg-indigo-50/85 dark:border-indigo-900/60 dark:bg-indigo-950/35',
  finops: 'border-amber-200 bg-amber-50/85 dark:border-amber-900/60 dark:bg-amber-950/30',
  memory: 'border-sky-200 bg-sky-50/85 dark:border-sky-900/60 dark:bg-sky-950/30',
  rsi: 'border-emerald-200 bg-emerald-50/85 dark:border-emerald-900/60 dark:bg-emerald-950/30',
  gateway: 'border-zinc-300 bg-zinc-100/90 dark:border-zinc-700 dark:bg-zinc-800/70',
};

const TILE_ROLE: Record<CapabilityId, BiText> = {
  engine: { zh: '主链路', en: 'Primary path' },
  finops: { zh: '只读旁路', en: 'Read-only bypass' },
  memory: { zh: '只读旁路', en: 'Read-only bypass' },
  rsi: { zh: '外环旁路', en: 'Outer-loop bypass' },
  gateway: { zh: '模型转发', en: 'Model forwarding' },
};

const TILE_DETAIL: Record<CapabilityId, BiText> = {
  engine: {
    zh: '规则分层 · Fast/Slow 双车道 · 缓存证据保留 · 失败自动升级',
    en: 'Rule-based tiers · Fast/Slow lanes · cache preserved · automatic escalation',
  },
  finops: {
    zh: '只读成本账本 · 4 类 fail-closed 成本口径 · 原币种对账与月结导出',
    en: 'Read-only ledger · 4 fail-closed cost bases · reconciliation, close & export',
  },
  memory: {
    zh: '跨会话记忆与 Git 校验检查点，实现跨客户端交接',
    en: 'Cross-session memory with Git-verified checkpoints for client handoff',
  },
  rsi: {
    zh: '门禁评审与配对评估驱动的外环策略实验',
    en: 'Outer-loop policy experiments driven by gated review and paired evaluations',
  },
  gateway: {
    zh: '纯模型网关：虚拟密钥与预算控制，不承载路由决策',
    en: 'Pure model gateway: virtual keys & budget control, no routing decisions',
  },
};

interface EvidenceRow {
  id: Exclude<CapabilityId, 'gateway'>;
  tag: BiText;
  summary: BiText;
  metric: string;
  targetPage: PageId;
}

const EVIDENCE_ROWS: EvidenceRow[] = [
  {
    id: 'engine',
    tag: { zh: '主链路 · 自动分层', en: 'Primary path · auto-tiered' },
    summary: {
      zh: '自动分层路由：成本降低 77%–91%（盲评 4.60 vs all-plan 4.57），缓存命中 89.3%',
      en: 'Auto-tiered routing: 77%–91% savings (4.60 vs 4.57 blind score), 89.3% cache hit',
    },
    metric: 'p95 40.67 ms',
    targetPage: 'engine',
  },
  {
    id: 'finops',
    tag: { zh: '只读旁路 · 4 类口径', en: 'Read-only bypass · 4 cost bases' },
    summary: {
      zh: '只读旁路账本：4 类 fail-closed 成本口径、原币种对账、月结与 FOCUS 导出',
      en: 'Read-only ledger: 4 fail-closed cost bases, CNY/USD reconciliation, month-end close and FOCUS export',
    },
    metric: 'FOCUS 1.4',
    targetPage: 'finops',
  },
  {
    id: 'rsi',
    tag: { zh: '外环旁路 · 门控演进', en: 'Outer loop · gated evolution' },
    summary: {
      zh: '外环策略实验：门禁评审 + 24 组固化配对评估 + 按用户隔离的记忆',
      en: 'Outer-loop policy experiments: gated review + 24 frozen paired evaluations + per-user isolated memory',
    },
    metric: '24 pairs',
    targetPage: 'rsi',
  },
  {
    id: 'memory',
    tag: { zh: '旁路 · 跨会话记忆', en: 'Bypass · cross-session memory' },
    summary: {
      zh: '双轨旁路记忆 + Git 校验检查点，实现跨客户端交接（6 轮实测）',
      en: 'Dual-track bypass memory + Git-verified checkpoints for cross-client handoff (6-round field test)',
    },
    metric: '6 rounds',
    targetPage: 'memory',
  },
];

/* Request journey: fixed step labels; every detail value comes from the selected scenario. */
const TRACE_JOURNEY: {
  label: BiText;
  mono?: boolean;
  detail: (scenario: TraceScenario, lang: Lang) => string;
}[] = [
  { label: { zh: '收到请求', en: 'Request received' }, detail: (s, lang) => s.input[lang] },
  {
    label: { zh: '完成决策', en: 'Decision made' },
    mono: true,
    detail: (s) => `score ${s.score} → ${s.alias} · ${s.tier}`,
  },
  {
    label: { zh: '质量校验', en: 'Quality verified' },
    mono: true,
    detail: (s) => s.gateAction,
  },
  { label: { zh: '返回响应', en: 'Response returned' }, detail: (s, lang) => s.output[lang] },
];

const TILE_BASE =
  'topics-capability group relative cursor-pointer rounded border text-left';

const SELECTED_PILL =
  'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-900';
const IDLE_PILL =
  'border-[var(--line-structure)] bg-[var(--surface-chrome)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] secondary-control transition-colors duration-[var(--motion-fast)]';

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

  // Live motion only runs while the demo is on screen.
  const rootRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  const scenario =
    SCENARIOS.find((s) => s.id === selectedScenarioId) ?? SCENARIOS[0];

  // Engine is the primary path, so selecting it also clears "Bypass only".
  const selectModule = (next: ModuleFilter) => {
    setModuleFilter(next);
    if (next === 'engine') setOnlyBypass(false);
  };

  const clearFilters = () => {
    setModuleFilter('all');
    setOnlyBypass(false);
  };

  const isMuted = (id: CapabilityId) =>
    (moduleFilter !== 'all' && moduleFilter !== id) ||
    (onlyBypass && id === 'engine');
  // The gateway tile opens the API page, so it is never pressed.
  const isPressed = (id: CapabilityId) => moduleFilter === id;

  const evidenceRows = EVIDENCE_ROWS.filter((r) => {
    if (onlyBypass && r.id === 'engine') return false;
    if (moduleFilter === 'all') return true;
    return r.id === moduleFilter;
  });

  return (
    <div
      ref={rootRef}
      data-visible={isVisible}
      className="topics-demo my-6 overflow-hidden rounded-[var(--radius-panel)] border border-[var(--line-structure)] bg-[var(--surface-card)] shadow-[var(--shadow-interactive)]"
    >
      {/* Top window switcher matching Langfuse Topics demo toggling between Trace & Topics LIVE */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[var(--accent-soft)] text-[var(--accent-primary)]">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
            SuperAIDC
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-[var(--status-success)]/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-[var(--status-success-text)]">
            <span className="live-dot h-1.5 w-1.5 rounded-full" />
            LIVE
          </span>
          <span className="hidden items-center gap-1 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] sm:inline-flex">
            {CAPABILITY_LABELS.engine[lang]}
            {isZh ? ' · 自动模式' : ' · auto'}
            <ChevronDown className="h-3 w-3 opacity-60" />
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setHeroMode('ecosystem')}
            aria-pressed={heroMode === 'ecosystem'}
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
            aria-pressed={heroMode === 'trace'}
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
              {FILTER_OPTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectModule(id)}
                  aria-pressed={moduleFilter === id}
                  className={`cursor-pointer rounded border px-2 py-0.5 font-medium transition-colors ${
                    moduleFilter === id ? SELECTED_PILL : IDLE_PILL
                  }`}
                >
                  {label[lang]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1 rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] p-0.5">
                <button
                  type="button"
                  onClick={() => setVisualMode('treemap')}
                  aria-pressed={visualMode === 'treemap'}
                  className={`cursor-pointer rounded px-2 py-0.5 secondary-control transition-colors duration-[var(--motion-fast)] text-[11px] font-medium ${
                    visualMode === 'treemap'
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-[var(--shadow-interactive)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Treemap
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('scatter')}
                  aria-pressed={visualMode === 'scatter'}
                  className={`cursor-pointer rounded px-2 py-0.5 secondary-control transition-colors duration-[var(--motion-fast)] text-[11px] font-medium ${
                    visualMode === 'scatter'
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-[var(--shadow-interactive)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Scatter
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOnlyBypass((v) => !v)}
                aria-pressed={onlyBypass}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[var(--text-secondary)] secondary-control transition-colors duration-[var(--motion-fast)]"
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
            /* Proportional Treemap layout modeled directly after Langfuse Topics screenshot.
               Tile order and spans are static; filtering only changes muted/pressed state. */
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              {/* Primary large block: Intelligent Routing */}
              <button
                type="button"
                onClick={() => selectModule('engine')}
                data-muted={isMuted('engine')}
                aria-pressed={isPressed('engine')}
                className={`${TILE_BASE} flex min-h-[158px] flex-col justify-between p-3 sm:col-span-5 ${TILE_TINT.engine}`}
              >
                <div>
                  <span className="rounded bg-indigo-200/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-950 dark:bg-indigo-900 dark:text-indigo-100">
                    {TILE_ROLE.engine[lang]}
                  </span>
                  <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                    {CAPABILITY_LABELS.engine[lang]}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {TILE_DETAIL.engine[lang]}
                  </p>
                </div>
                <div className="flex items-end justify-between gap-2">
                  <span className="font-mono text-lg font-bold text-[var(--text-primary)]">
                    77%–91%
                  </span>
                  <span className="text-right text-[11px] text-[var(--text-secondary)]">
                    {isZh
                      ? '成本节约 · 盲评 4.60/5 · 缓存命中 89.3%'
                      : 'cost savings · 4.60/5 blind quality · 89.3% cache'}
                  </span>
                </div>
              </button>

              {/* Middle block: Cost Intelligence + Adaptive Memory */}
              <div className="grid grid-rows-2 gap-2 sm:col-span-4">
                <button
                  type="button"
                  onClick={() => selectModule('finops')}
                  data-muted={isMuted('finops')}
                  aria-pressed={isPressed('finops')}
                  className={`${TILE_BASE} flex flex-col justify-between p-2.5 ${TILE_TINT.finops}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {CAPABILITY_LABELS.finops[lang]}
                    </span>
                    <span className="rounded bg-amber-200/70 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900 dark:bg-amber-900/70 dark:text-amber-200">
                      {TILE_ROLE.finops[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    {TILE_DETAIL.finops[lang]}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => selectModule('memory')}
                  data-muted={isMuted('memory')}
                  aria-pressed={isPressed('memory')}
                  className={`${TILE_BASE} flex flex-col justify-between p-2.5 ${TILE_TINT.memory}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {CAPABILITY_LABELS.memory[lang]}
                    </span>
                    <span className="rounded bg-sky-200/70 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-sky-900 dark:bg-sky-900/70 dark:text-sky-200">
                      {TILE_ROLE.memory[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    {TILE_DETAIL.memory[lang]}
                  </p>
                </button>
              </div>

              {/* Right column: Policy Lab + Model Gateway */}
              <div className="grid grid-rows-2 gap-2 sm:col-span-3">
                <button
                  type="button"
                  onClick={() => selectModule('rsi')}
                  data-muted={isMuted('rsi')}
                  aria-pressed={isPressed('rsi')}
                  className={`${TILE_BASE} flex flex-col justify-between p-2.5 ${TILE_TINT.rsi}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {CAPABILITY_LABELS.rsi[lang]}
                    </span>
                    <span className="rounded bg-emerald-200/70 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900 dark:bg-emerald-900/70 dark:text-emerald-200">
                      {TILE_ROLE.rsi[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    {TILE_DETAIL.rsi[lang]}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('api')}
                  data-muted={isMuted('gateway')}
                  className={`${TILE_BASE} flex flex-col justify-between p-2.5 ${TILE_TINT.gateway}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {CAPABILITY_LABELS.gateway[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      API →
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    {TILE_DETAIL.gateway[lang]}
                  </p>
                </button>
              </div>
            </div>
          ) : (
            /* Scatter Plot View: Cost vs Quality across routing modes */
            <div className="rounded border border-[var(--line-structure)] bg-[var(--surface-bg)] p-3">
              <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>
                  {isZh
                    ? '成本节约 vs 盲评质量散点分布（12 项任务双盲评）'
                    : 'Cost Savings vs Blind Quality Scatter (12-task double-blind review)'}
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

                {/* Intelligent Routing sweet spot */}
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
                  {CAPABILITY_LABELS.engine[lang]} (4.60 / 77%–91%)
                </text>
                <text x="146" y="48" fill="var(--text-muted)" fontSize="10">
                  {isZh ? '30-turn 全通 · 89.3% 缓存命中' : '30-turn pass · 89.3% cache'}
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
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-muted)]">
              <span>
                {isZh
                  ? '能力与验证摘要（点击查看详情页）'
                  : 'Capability & Evidence Summary (click to inspect)'}
              </span>
              <span className="font-mono">
                {evidenceRows.length} / {EVIDENCE_ROWS.length}
              </span>
            </div>
            <div className="divide-y divide-[var(--line-structure)] text-xs">
              {evidenceRows.length === 0 ? (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-[var(--text-secondary)]"
                >
                  <span>
                    {isZh
                      ? `当前筛选下没有匹配的能力：${CAPABILITY_LABELS.engine.zh}属于主链路，会被“仅看旁路”隐藏。`
                      : `No capability matches these filters: ${CAPABILITY_LABELS.engine.en} is the primary path, so “Bypass only” hides it.`}
                  </span>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className={`cursor-pointer rounded border px-2 py-0.5 font-medium transition-colors ${IDLE_PILL}`}
                  >
                    {isZh ? '清除筛选' : 'Clear filters'}
                  </button>
                </div>
              ) : (
                evidenceRows.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => onNavigatePage(row.targetPage)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left transition-colors hover:bg-[var(--surface-chrome)]/60"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {CAPABILITY_LABELS[row.id][lang]}
                        </span>
                        <span className="rounded bg-[var(--surface-chrome)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {row.tag[lang]}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                        {row.summary[lang]}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {row.metric}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </div>
                  </button>
                ))
              )}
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
                aria-pressed={selectedScenarioId === s.id}
                className={`cursor-pointer rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  selectedScenarioId === s.id ? SELECTED_PILL : IDLE_PILL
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
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <Activity className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-base font-semibold text-[var(--text-primary)]">
                    {scenario.name}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] text-[var(--text-muted)]">
                  <span>{scenario.timestamp}</span>
                  <span>
                    {isZh ? '决策' : 'decision'}: {scenario.pipelineMs}
                  </span>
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

            {/* Request journey: keyed by scenario so each selection plays one short sequence */}
            <ol
              key={scenario.id}
              className="trace-journey mt-3.5"
              aria-label={isZh ? '请求处理路径' : 'Request journey'}
            >
              {TRACE_JOURNEY.map((step, index) => (
                <li
                  key={step.label.en}
                  style={{ '--trace-index': index } as React.CSSProperties}
                >
                  <span className="trace-step-dot" aria-hidden="true" />
                  <span className="trace-step-label">{step.label[lang]}</span>
                  <span
                    className={`trace-step-detail ${step.mono ? 'font-mono' : ''}`}
                    title={step.detail(scenario, lang)}
                  >
                    {step.detail(scenario, lang)}
                  </span>
                </li>
              ))}
            </ol>

            {/* Subtabs matching Preview | Metadata | Scores | Log View + Formatted | Raw */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-structure)] pb-2 text-xs">
              <div className="flex items-center gap-4">
                {(
                  [
                    ['preview', isZh ? '预览 Preview' : 'Preview'],
                    ['layers', isZh ? '六层决策 L1–L6' : 'L1–L6 Pipeline'],
                    ['archive', isZh ? '归档 Archive' : 'Archive'],
                    ['cost', isZh ? '质量与门控' : 'Gate & Quality'],
                  ] as const
                ).map(([tId, label]) => (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => setTraceTab(tId)}
                    aria-pressed={traceTab === tId}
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
                  aria-pressed={formatMode === 'formatted'}
                  className={`cursor-pointer rounded px-2 py-0.5 secondary-control transition-colors duration-[var(--motion-fast)] ${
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
                  aria-pressed={formatMode === 'raw'}
                  className={`cursor-pointer rounded px-2 py-0.5 secondary-control transition-colors duration-[var(--motion-fast)] ${
                    formatMode === 'raw'
                      ? 'bg-[var(--surface-card)] font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Raw
                </button>
              </div>
            </div>

            {/* Keyed wrapper: a short opacity fade on every tab or format switch */}
            <div
              key={formatMode === 'raw' ? 'raw' : traceTab}
              className="trace-panel"
            >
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
                <pre className="mt-3 overflow-x-auto rounded border border-[var(--line-structure)] bg-[var(--surface-card)] p-3 text-[12px] leading-relaxed text-[var(--text-primary)]">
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
                      Gate: {scenario.gateAction} ·{' '}
                      {isZh
                        ? '归档：JSONL 追加写入，每次尝试独立记录'
                        : 'Archive: append-only JSONL, one record per attempt'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('engine')}
                    className="cursor-pointer rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-2.5 py-1 font-medium text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]"
                  >
                    {isZh
                      ? `查看${CAPABILITY_LABELS.engine.zh}详述 →`
                      : `Open ${CAPABILITY_LABELS.engine.en} Docs →`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
