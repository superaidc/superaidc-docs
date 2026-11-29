import type {
  BiText,
  FaqItem,
  Lang,
  PageId,
  SearchEntry,
  SidebarGroup,
  SpecTabItem,
  TocItem,
} from '../types';

export const ANNOUNCEMENT: BiText = {
  zh: 'SuperAIDC V5 验证简报：aidc-auto 对比全量 Plan 节省 77%–91% 成本，盲评质量 4.60/5 → 查看基准详情',
  en: 'SuperAIDC V5 Briefing: aidc-auto saves 77%–91% vs all-plan at 4.60/5 blind quality → View benchmarks',
};

export const TOP_TABS: { id: PageId; label: BiText }[] = [
  { id: 'overview', label: { zh: '体系总览', en: 'Docs · Overview' } },
  { id: 'engine', label: { zh: '六层路由引擎', en: '6-Layer Engine' } },
  { id: 'finops', label: { zh: 'FinOps 账本', en: 'FinOps Ledger' } },
  { id: 'rsi', label: { zh: 'RSI 外环门控', en: 'RSI Outer Loop' } },
  { id: 'memory', label: { zh: '会话记忆与检查点', en: 'Session Memory' } },
  { id: 'api', label: { zh: '红线与接口', en: 'Redlines & API' } },
];

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    title: { zh: '体系概览', en: 'Get Started' },
    items: [
      {
        id: 'overview',
        label: { zh: 'SuperAIDC 全景介绍', en: 'SuperAIDC Overview' },
        badge: 'V5',
      },
      {
        id: 'overview',
        anchor: 'how-it-works',
        label: { zh: '六层决策与旁路原理', en: 'How SuperAIDC works' },
      },
      {
        id: 'overview',
        anchor: 'get-started',
        label: { zh: '快速部署与接入', en: 'Get started' },
      },
    ],
  },
  {
    title: { zh: '核心引擎 (aidc-lab)', en: 'Core Engine' },
    items: [
      {
        id: 'engine',
        label: { zh: '六层路由引擎 L1–L6', en: 'Six-Layer Engine' },
        badge: ':4000',
      },
      {
        id: 'engine',
        anchor: 'benchmarks',
        label: { zh: '成本与质量实测基准', en: 'Cost & Quality Benchmarks' },
      },
      {
        id: 'engine',
        anchor: 'v5-scale',
        label: { zh: 'V5 多端与千席预演', en: 'V5 & 1,000-Seat Pre-Prod' },
      },
    ],
  },
  {
    title: { zh: '解耦旁路生态', en: 'Bypass Ecosystem' },
    items: [
      {
        id: 'finops',
        label: { zh: 'aidc-finops 成本账本', en: 'AIDC FinOps Ledger' },
        badge: ':8090',
      },
      {
        id: 'rsi',
        label: { zh: 'aidc-rsi-poc G0–G6 外环', en: 'RSI Outer Loop (G0–G6)' },
        badge: 'PoC',
      },
      {
        id: 'memory',
        label: { zh: 'session-memory-poc 记忆', en: 'Session Memory & Checkpoints' },
        badge: 'V5',
      },
    ],
  },
  {
    title: { zh: '红线、协议与仓库', en: 'Platform & Contracts' },
    items: [
      {
        id: 'api',
        label: { zh: 'HARD 架构红线与接口', en: 'Redlines, API, MCP & CLI' },
        badge: ':4100',
      },
      {
        id: 'overview',
        anchor: 'faq',
        label: { zh: '常见问题 FAQ', en: 'FAQ' },
      },
    ],
  },
];

export const PAGE_TOC: Record<PageId, TocItem[]> = {
  overview: [
    { id: 'hero', label: { zh: 'SuperAIDC', en: 'SuperAIDC' } },
    { id: 'how-it-works', label: { zh: '工作原理', en: 'How SuperAIDC works' } },
    { id: 'bypass-subsystems', label: { zh: '解耦旁路子系统', en: 'Bypass subsystems' } },
    { id: 'get-started', label: { zh: '快速开始', en: 'Get started' } },
    { id: 'benchmarks', label: { zh: '基准与成本证据', en: 'Benchmarks & costs' } },
    { id: 'api-access', label: { zh: 'API、MCP 与 CLI 接入', en: 'Access via API, MCP & CLI' } },
    { id: 'redlines', label: { zh: '架构红线与当前状态', en: 'Redlines & readiness' } },
    { id: 'faq', label: { zh: '常见问题', en: 'FAQ' } },
  ],
  engine: [
    { id: 'hero', label: { zh: 'aidc-lab 六层引擎', en: 'aidc-lab Engine' } },
    { id: 'layers', label: { zh: 'L1–L6 逐层解析', en: 'L1–L6 Pipeline' } },
    { id: 'aliases', label: { zh: '双协议与模型别名', en: 'Aliases & Ingress' } },
    { id: 'benchmarks', label: { zh: 'P4–P11 实测基准', en: 'P4–P11 Benchmarks' } },
    { id: 'v5-scale', label: { zh: 'V5 与千席 k3d-seat', en: 'V5 & 1,000-Seat Status' } },
  ],
  finops: [
    { id: 'hero', label: { zh: 'aidc-finops 账本', en: 'aidc-finops Ledger' } },
    { id: 'cost-bases', label: { zh: '4 类 fail-closed 口径', en: '4 Cost Bases' } },
    { id: 'schema', label: { zh: 'PostgreSQL 16 分区表', en: 'PG 16 Partitioned Schema' } },
    { id: 'focus', label: { zh: '月结与 FOCUS 1.4 导出', en: 'Close & FOCUS 1.4' } },
  ],
  rsi: [
    { id: 'hero', label: { zh: 'aidc-rsi-poc 外环', en: 'aidc-rsi-poc Loop' } },
    { id: 'five-layers', label: { zh: '五层解耦架构', en: '5-Layer Decoupling' } },
    { id: 'gates', label: { zh: 'G0–G6 门禁清单', en: 'G0–G6 Gates' } },
    { id: 'paired-eval', label: { zh: '配对评估与准入状态', en: 'Paired Eval & Readiness' } },
  ],
  memory: [
    { id: 'hero', label: { zh: 'session-memory-poc', en: 'session-memory-poc' } },
    { id: 'dual-track', label: { zh: 'claude-mem + Mem0 双轨', en: 'Dual-Track Bypass' } },
    { id: 'checkpoints', label: { zh: 'SessionCheckpoint v1', en: 'SessionCheckpoint v1' } },
    { id: 'mcp', label: { zh: 'Stdio MCP 与交接实测', en: 'Stdio MCP & Handoff' } },
  ],
  api: [
    { id: 'hero', label: { zh: '红线与接口规范', en: 'Redlines & Interfaces' } },
    { id: 'hard-redlines', label: { zh: '四大 HARD 架构红线', en: '4 HARD Redlines' } },
    { id: 'endpoints', label: { zh: 'HTTP / CLI / MCP 清单', en: 'HTTP / CLI / MCP Index' } },
    { id: 'repos', label: { zh: 'superaidc 仓库地图', en: 'superaidc Repo Map' } },
  ],
};

export const SPEC_TABS: SpecTabItem[] = [
  {
    id: 'classifier',
    label: { zh: 'L2 分类规则 & 别名', en: 'L2 Classifier & Aliases' },
    filename: 'engine/app/classifier.py + config.py',
    code: `# L2 Stateless Explainable Scorer (rules_v1, 0..100)
# - Input size score: 0..25 | History turns score: 0..12
# - Tool signatures & multi-file edit intent | Plan signals

TIER_THRESHOLDS = {
    "cheap":   "< 20   -> aidc-fast (openrouter/minimax/minimax-m3.1-flash:free, low reasoning)",
    "smart":   "20..84 -> aidc-work (minimax/MiniMax-M3.1-Flash-Preview)",
    "hardest": ">= 85  -> aidc-plan (xai/grok-4.7)",
}

# Hard Overrides & P7+ Within-Tier Reasoning:
# 1. "Plan mode is active" or ExitPlanMode tool -> locks "hardest" (aidc-plan)
# 2. Auxiliary / background calls (request_class=auxiliary) -> demote to "cheap"
# 3. ENGINE_REASONING_WITHIN_TIER = off | shadow | apply
#    boundaries: cheap upper = 16, smart lower = 28`,
  },
  {
    id: 'archive',
    label: { zh: 'Archive Schema (p4-1)', en: 'Archive Schema (p4-1)' },
    filename: '/data/archive/YYYY-MM-DD.jsonl',
    code: `{
  "schema_version": "p4-1",
  "engine_mode": "auto",
  "request": {
    "kind": "messages | chat.completions",
    "client": "claude-code | opencode | pi | sdk",
    "model_alias": "aidc-auto",
    "task_id": "task_run_...",
    "attempt_index": 0
  },
  "features": { "msg_count": 14, "tool_count": 6, "code_ratio": 0.42 },
  "decision": {
    "mode": "auto", "route_mode": "auto",
    "requested_alias": "aidc-auto", "applied_alias": "aidc-work",
    "tier": "smart", "applied_tier": "smart", "tier_match": true,
    "lane": "slow", "reason": "rules_v1_score_54",
    "degraded_from": null, "escalated_from": null,
    "queue_wait_ms": 0, "pipeline_ms": 24.1,
    "layers": { "l1": "...", "l2_request_class": "main", "l3": "warm", "l4": "slow", "l5": "quantified" }
  },
  "execution": { "provider": "minimax", "tokens_in": 18200, "status": 200, "retries": 0 },
  "return": { "stop_reason": "end_turn", "quality_flags": [], "gate_trigger": null, "gate_action": "none" }
}`,
  },
  {
    id: 'rsi-gates',
    label: { zh: 'RSI G0–G6 门禁', en: 'RSI Gates (G0–G6)' },
    filename: 'aidc-rsi-poc/scripts/loop_once.py',
    code: `# Frozen authoritative loop (md5: 85c298146411229238b5e90a1e60ac17)
# Atomic writeback to policy/policy.md ONLY when all(G0..G6) pass AND --allow-write

G0_WORKSPACE   = "cwd == ~/opencode/work/aidc-rsi-poc/ and aidc-lab git status --porcelain == ''"
G1_LITELLM     = "GET http://127.0.0.1:4100/health/readiness == 200 (< 5s)"
G2_ZERO_DIFF   = "0 diffs in aidc-lab/engine, deploy/k3d, or LiteLLM config"
G3_MEM0_SCOPE  = "All Mem0 calls include filters.user_id (cross-user A/B isolation passes)"
G4_NO_CMEM_EXT = "MEM0_API_KEY/HOST, OPENAI_BASE_URL, LITELLM_BASE_URL, CMEM_URL exclude cmem.ai & cmem-pro"
G5_SCORE_GATE  = "score.json (aidc-score/v1: quality_score, cost_cny, latency_s, task_pass_rate) && gate == 'pass'"
G6_IDEMPOTENT  = "Same run_id cannot double-write policy.md (backs up policy.prev.md)"`,
  },
  {
    id: 'checkpoint',
    label: { zh: 'SessionCheckpoint v1', en: 'SessionCheckpoint v1' },
    filename: 'session-memory-poc/scripts/session_checkpoint.py',
    code: `{
  "schema": "SessionCheckpoint/v1",
  "owner": "kabishou11",
  "session": "v5-handoff-01",
  "generation": 4,
  "goal": "Cross-client task handoff between Claude Code and Pi with Git verification",
  "todo": ["Verify blob OID before resuming fact statements", "Expose read-only checkpoint_resume via stdio MCP"],
  "facts": [
    {
      "id": "fact-1",
      "statement": "checkpoint_mcp.py declares protocol 2025-06-18 and disables checkpoint_save unless SESSION_CHECKPOINT_ALLOW_SAVE=1",
      "observed_at": "2026-11-26T14:20:00+08:00",
      "reference_ids": ["ref-mcp"]
    }
  ],
  "references": [
    {
      "id": "ref-mcp",
      "repo": "session-memory-poc",
      "revision": "9bc76e7...",
      "path": "scripts/checkpoint_mcp.py",
      "start_line": 1, "end_line": 140,
      "git_blob_oid": "sha1...", "file_sha256": "...", "slice_sha256": "..."
    }
  ]
}`,
  },
];

export const MAIN_FAQS: FaqItem[] = [
  {
    id: 'why-not-litellm',
    question: {
      zh: '为什么不把六层路由、Lane 或 RSI 逻辑直接写进 LiteLLM？',
      en: 'Why are routing, lanes, and RSI kept out of LiteLLM?',
    },
    answer: {
      zh: '根据 superaidc 组织级 HARD 架构红线，LiteLLM（:4100）仅作为纯模型网关使用（负责 OpenAI 兼容转发、Virtual Keys 虚拟密钥与上游模型映射）。将业务路由下沉至网关会破坏证据归档（p4-1 JSONL）、双协议精细语义与旁路可回滚性；aidc-engine（:4000）与 LiteLLM（:4100）严格解耦。',
      en: 'Under superaidc HARD architectural redlines, LiteLLM (:4100) acts strictly as a pure model gateway (OpenAI-compatible forwarding, virtual keys, and upstream mapping). Keeping the six-layer routing engine in aidc-engine (:4000) preserves dual-protocol semantics, p4-1 archive completeness, and instant rollback isolation.',
    },
    links: [
      {
        label: { zh: '查看四大 HARD 红线', en: 'View 4 HARD Redlines' },
        pageId: 'api',
        anchor: 'hard-redlines',
      },
    ],
  },
  {
    id: 'why-l5-no-trim',
    question: {
      zh: '为什么 L5 上下文证据层放弃了去重（dedupe）和截断（trim）？',
      en: 'Why did L5 reject prompt deduplication and trimming?',
    },
    answer: {
      zh: 'P5 实测数据显示：dedupe 仅节省 0.1% 字符数，收益微乎其微；而 trim 虽减少 11%–13% 字符数，却会破坏高达 30k-token 的前缀提示词缓存（Prompt Cache），反而大幅推高实际延迟与费用。因此 L5 定型为结构化量化与缓存保留（当前归档缓存命中率 89.3%，p50 高达 99.2%）。',
      en: 'P5 experiments showed dedupe saved only 0.1% of characters, while trim saved 11%–13% of characters at the severe cost of invalidating 30k-token prompt caches. L5 therefore focuses on structural quantification and cache preservation (achieving 89.3% archive cache hit rate, 99.2% p50).',
    },
    links: [
      {
        label: { zh: '查看 L1–L6 逐层解析', en: 'Explore L1–L6 details' },
        pageId: 'engine',
        anchor: 'layers',
      },
    ],
  },
  {
    id: 'finops-focus',
    question: {
      zh: 'aidc-finops 如何处理多币种对账和未归属流量？会拦截线上请求吗？',
      en: 'How does aidc-finops handle multi-currency reconciliation and unattributed traffic? Can it block requests?',
    },
    answer: {
      zh: 'aidc-finops（:8090）是纯粹的只读旁路账本，永不代理模型流量也不做预算熔断（预算控制归属 LiteLLM Virtual Keys）。缺失归属的流量落入 unattributed 桶；4 类成本口径均采用 fail-closed 机制。FOCUS 1.4 导出目前是列映射草案，尚未正式出件；同聚合组混币种、存在待关联调用或未核销采购贷项凭证时以 exit code 2 拒绝导出。',
      en: 'aidc-finops (:8090) is a strictly read-only bypass ledger—it never proxies traffic or circuit-breaks budgets (handled by LiteLLM Virtual Keys). Unmatched attribution lands in an unattributed bucket; all 4 cost bases are fail-closed. The FOCUS 1.4 export is a draft column mapping and has not been formally released; it exits with code 2 on mixed currencies, pending call correlations, or unclosed invoice credits.',
    },
    links: [
      {
        label: { zh: '深入 aidc-finops 架构', en: 'Inspect aidc-finops' },
        pageId: 'finops',
      },
    ],
  },
  {
    id: 'readiness-v5',
    question: {
      zh: '当前 V5 与千席规模部署的真实就绪度如何？',
      en: 'What is the verified readiness status for V5 and 1,000-seat rollout?',
    },
    answer: {
      zh: 'V5 核心证据链已通过多端验证：aidc-context-v5.zip 在 Claude Code 2.1.267 / Pi 1.5.2 / OpenCode 2.3.0 通过全部 44 项检查；session-memory-poc 完成 6 轮 Claude Code ↔ Pi 双向交接；aidc-rsi-poc 的 CONDITIONAL GO 是 2026-11-05 对小范围内部试用的结论。容量分三种状态：deploy/k3d-seat 的千席隔离短压只用于诊断，20 req/s 一次（901 发起 / 696 完成）因 LiteLLM 镜像 VM 全局 OOM 中断，容量门保持关闭；千席规模按冻结的放量条件逐档评审，尚未开始。v1.112.0-rc.1 的原生周期计数仍为 blocked_native_utc，大规模开放前为 NO-GO。',
      en: 'V5 context evidence passed 44 checks across Claude Code 2.1.267, Pi 1.5.2, and OpenCode 2.3.0; session-memory-poc passed 6-round Claude Code ↔ Pi handoffs; aidc-rsi-poc received CONDITIONAL GO for a small internal trial on 2026-11-05. Capacity has three states: the k3d-seat isolated 1,000-seat short load is diagnostic only, and its 20 req/s run (901 initiated / 696 completed) was cut short by LiteLLM VM OOM, so the capacity gate stays closed; 1,000-seat rollout is reviewed stage by stage against frozen conditions and has not started. Billing-period native counters remain blocked_native_utc on v1.112.0-rc.1, keeping mass rollout NO-GO.',
    },
    links: [
      {
        label: { zh: '查看 V5 与千席压测记录', en: 'View V5 & k3d-seat findings' },
        pageId: 'engine',
        anchor: 'v5-scale',
      },
    ],
  },
];

export const SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: 's-overview',
    pageId: 'overview',
    title: { zh: 'SuperAIDC 体系总览', en: 'SuperAIDC Platform Overview' },
    category: { zh: '总览', en: 'Overview' },
    snippet: {
      zh: '六层路由引擎 (:4000) + LiteLLM (:4100) + FinOps / Session Memory / RSI 解耦旁路',
      en: 'Six-layer routing engine (:4000) + LiteLLM (:4100) + FinOps / Memory / RSI bypasses',
    },
    keywords: 'superaidc overview architecture l1 l6 4000 4100',
  },
  {
    id: 's-layers',
    pageId: 'engine',
    anchor: 'layers',
    title: { zh: 'L1–L6 六层路由流水线', en: 'L1–L6 Six-Layer Routing Pipeline' },
    category: { zh: 'aidc-lab', en: 'aidc-lab' },
    snippet: {
      zh: '特征提取、rules_v1 复杂度评分 (<20/20-84/≥85)、缓存、双车道队列、上下文证据、回程升级',
      en: 'Features, rules_v1 scorer (<20/20-84/>=85), cache, fast/slow lane, L5 evidence, L6 escalate',
    },
    keywords: 'l1 l2 l3 l4 l5 l6 features classifier cache lane retrieval escalate',
  },
  {
    id: 's-benchmarks',
    pageId: 'engine',
    anchor: 'benchmarks',
    title: { zh: '77%–91% 成本节约与 P8–P11 基准', en: '77%–91% Cost Savings & P8–P11 Benchmarks' },
    category: { zh: '实测数据', en: 'Benchmarks' },
    snippet: {
      zh: '盲评 4.60 vs all-plan 4.57；P11 click #3818 节省 19.6 倍成本；缓存命中 89.3%',
      en: '4.60 vs 4.57 blind review; P11 click #3818 19.6x cheaper than plan; 89.3% cache hit',
    },
    keywords: 'benchmark p8 p9 p10 p11 click 3818 cache 89.3 4.60 savings',
  },
  {
    id: 's-finops',
    pageId: 'finops',
    title: { zh: 'aidc-finops 只读成本账本 & FOCUS 1.4', en: 'aidc-finops Cost Ledger & FOCUS 1.4' },
    category: { zh: 'FinOps', en: 'FinOps' },
    snippet: {
      zh: 'PG 16 UTC 月分区、4 类 fail-closed 成本口径、月结锁账、FOCUS 1.4 列映射草案导出',
      en: 'PG 16 UTC monthly partitions, 4 fail-closed cost bases, monthly close, draft FOCUS 1.4 column mapping',
    },
    keywords: 'finops 8090 focus 1.4 1.5 postgresql list_cost gateway_cost billed_cost reserved_cost',
  },
  {
    id: 's-rsi',
    pageId: 'rsi',
    title: { zh: 'aidc-rsi-poc G0–G6 外环门控', en: 'aidc-rsi-poc G0–G6 Outer Loop' },
    category: { zh: 'RSI', en: 'RSI' },
    snippet: {
      zh: 'Brain/Hands/Feet/Memory/Gateway 五层解耦、24 组固化任务、2026-11-05 小范围试用 CONDITIONAL GO',
      en: '5-layer decoupled loop, G0-G6 fail-closed gates, 24 paired tasks, CONDITIONAL GO for a small trial on 2026-11-05',
    },
    keywords: 'rsi g0 g1 g2 g3 g4 g5 g6 loop_once mem0 policy conditional go',
  },
  {
    id: 's-memory',
    pageId: 'memory',
    title: { zh: 'session-memory-poc 与跨端检查点', en: 'session-memory-poc & Checkpoints' },
    category: { zh: 'Session Memory', en: 'Memory' },
    snippet: {
      zh: 'claude-mem (:37701) + Mem0 双轨；SessionCheckpoint v1 Git 校验与 stdio MCP',
      en: 'claude-mem (:37701) + Mem0; Git-verified SessionCheckpoint v1 & stdio MCP 2025-06-18',
    },
    keywords: 'session memory claude-mem mem0 qdrant checkpoint mcp claude code pi 37701',
  },
  {
    id: 's-redlines',
    pageId: 'api',
    anchor: 'hard-redlines',
    title: { zh: '四大 HARD 架构红线与接口清单', en: '4 HARD Architectural Redlines & API' },
    category: { zh: '红线与接口', en: 'Redlines & API' },
    snippet: {
      zh: ':4000 aidc-engine / :4100 LiteLLM / Brain RSI / Hermes memory 严格隔离边界',
      en: ':4000 aidc-engine / :4100 LiteLLM / Brain RSI / Hermes memory strict isolation',
    },
    keywords: 'redline hard 4000 4100 hermes litellm api cli mcp endpoints',
  },
];

export const PAGE_ORDER: PageId[] = [
  'overview',
  'engine',
  'finops',
  'rsi',
  'memory',
  'api',
];

export const PAGE_META: Record<
  PageId,
  { breadcrumb: BiText[]; title: BiText; subtitle: BiText }
> = {
  overview: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '架构体系', en: 'Architecture' },
      { zh: 'SuperAIDC', en: 'SuperAIDC' },
    ],
    title: {
      zh: 'SuperAIDC',
      en: 'SuperAIDC',
    },
    subtitle: {
      zh: 'SuperAIDC 通过六层路由决策引擎（:4000）统一承接双协议 AI 流量，并以严格解耦的旁路体系完成成本核算、会话记忆与门控自我改进（RSI）。在保持旗舰级推理质量的前提下降低 77%–91% 模型成本，提供全链路成本与质量证据闭环。',
      en: 'SuperAIDC routes dual-protocol AI traffic through a six-layer decision engine (:4000) paired with decoupled bypass systems for cost accounting, session memory, and gated self-improvement (RSI). Reduce model spend by 77%–91% while preserving flagship reasoning quality with closed-loop cost and quality evidence.',
    },
  },
  engine: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '核心引擎', en: 'Core Engine' },
      { zh: 'aidc-lab 六层路由引擎', en: 'aidc-lab Six-Layer Engine' },
    ],
    title: {
      zh: 'aidc-lab：六层路由引擎',
      en: 'aidc-lab: Six-Layer Routing Engine',
    },
    subtitle: {
      zh: '单进程流水线实现的六阶段推理调度与证据采集系统：统一接入 Anthropic (/v1/messages) 与 OpenAI (/v1/chat/completions) 双协议，在 40ms 级别开销内完成特征提取、规则评分、缓存标记、双车道调度与回程质量升级。',
      en: 'A single-pipeline six-stage routing engine over Anthropic (/v1/messages) and OpenAI (/v1/chat/completions) ingress. Executes feature extraction, explainable scoring, cache classification, dual-lane queueing, context preservation, and return quality escalation with ~40ms p95 overhead.',
    },
  },
  finops: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '旁路系统', en: 'Bypass Systems' },
      { zh: 'aidc-finops 成本账本', en: 'aidc-finops Cost Ledger' },
    ],
    title: {
      zh: 'aidc-finops：只读成本账本与任务监控',
      en: 'aidc-finops: Read-Only Cost Ledger',
    },
    subtitle: {
      zh: 'V5 内部成本核算与任务监控旁路（:8090）：基于 PostgreSQL 16 UTC 月分区账本，以 fail-closed 四口径模型进行组织/团队/主体的原币种对账、月度锁账与 FOCUS 1.4 列映射草案导出。',
      en: 'V5 internal cost accounting and task monitoring bypass (:8090). Powered by UTC monthly-partitioned PostgreSQL 16 tables with 4 fail-closed cost bases, original-currency reconciliation, monthly statement closes, and draft FOCUS 1.4 column-mapping CSV exports.',
    },
  },
  rsi: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '旁路系统', en: 'Bypass Systems' },
      { zh: 'aidc-rsi-poc 外环门控', en: 'aidc-rsi-poc Outer Loop' },
    ],
    title: {
      zh: 'aidc-rsi-poc：G0–G6 门控外环演进',
      en: 'aidc-rsi-poc: G0–G6 Outer-Loop PoC',
    },
    subtitle: {
      zh: '独立运行的五层解耦递归自我改进（RSI）旁路：仅只读消费引擎归档并通过 :4100 调用模型，只有 G0–G6 七道门禁全部通过且显式传入 --allow-write 时才原子写回 policy.md。',
      en: 'Standalone five-layer Recursive Self-Improvement (RSI) bypass. Reads engine quality reports strictly read-only, routes model calls exclusively through :4100, and writes policy.md atomically only when all G0–G6 gates pass with explicit --allow-write.',
    },
  },
  memory: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '旁路系统', en: 'Bypass Systems' },
      { zh: 'session-memory-poc', en: 'session-memory-poc' },
    ],
    title: {
      zh: 'session-memory-poc：双轨记忆与跨端检查点',
      en: 'session-memory-poc: Memory & V5 Checkpoints',
    },
    subtitle: {
      zh: '结合 claude-mem 会话观测（:37701）与 Mem0 用户画像的双轨记忆旁路，以及 V5 阶段经 Git 内容校验的跨客户端显式检查点（SessionCheckpoint v1）与只读 stdio MCP 适配器。',
      en: 'Dual-track session memory combining claude-mem (:37701) and Mem0 OSS user profiles, plus V5 Git-verified cross-client checkpoints (SessionCheckpoint v1) and a read-only-by-default stdio MCP server.',
    },
  },
  api: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '平台规范', en: 'Platform Contracts' },
      { zh: '红线与接口清单', en: 'Redlines & Interfaces' },
    ],
    title: {
      zh: '架构红线、端口拓扑与接口清单',
      en: 'HARD Redlines, Topology & Interfaces',
    },
    subtitle: {
      zh: '定义 superaidc 组织内所有仓库必须遵守的四条不可逾越边界、本地 k3d 与主机端口拓扑、HTTP/CLI/MCP 接口契约，以及 5 个核心仓库的职责分工。',
      en: 'Authoritative architectural boundaries across all superaidc repositories, k3d & localhost port topology, HTTP/CLI/MCP contract index, and the five-repository organization map.',
    },
  },
};

export function answerAiQuestion(q: string, lang: Lang): string {
  const lower = q.toLowerCase();
  const isZh = lang === 'zh';

  if (lower.includes('l1') || lower.includes('l2') || lower.includes('六层') || lower.includes('six') || lower.includes('layer') || lower.includes('路由')) {
    return isZh
      ? 'SuperAIDC 的六层路由引擎（aidc-lab, :4000）以单管道流水线执行：L1 特征提取（双协议归一 + hint header）→ L2 复杂度分类（rules_v1 无状态 0–100 评分：<20 fast、20–84 work、≥85 plan，Plan 模式锁死 hardest）→ L3 缓存分类（cold/warm 与 cache_control 计数）→ L4 双车道队列（Fast 直通 vs Slow 并发=2 信号量队列 + 超时 20s 降级）→ L5 上下文证据（量化并保留 30k+ 提示词缓存，P5 实验已否决 trim/dedupe）→ L6 回程处理（429/5xx/empty_output/parse_error 触发 fast→work→plan 自动升级并逐次独立归档）。'
      : 'aidc-lab (:4000) implements six pipeline stages: L1 Feature Extraction → L2 Classifier (rules_v1 0–100: <20 fast, 20–84 work, >=85 plan; Plan mode locks hardest) → L3 Cache Classification (cold/warm + cache_control breakpoints) → L4 Dual-Lane Queue (Fast direct vs Slow semaphore=2 with 20s wait & 1-step degradation) → L5 Context Evidence (preserves 30k+ prompt caches; trim/dedupe rejected in P5) → L6 Return Gate (429/5xx/empty/parse retry & escalation fast→work→plan with independent attempt archiving).';
  }
  if (lower.includes('finops') || lower.includes('成本') || lower.includes('focus') || lower.includes('8090') || lower.includes('账本')) {
    return isZh
      ? 'aidc-finops（:8090）是只读旁路账本，基于 PostgreSQL 16 UTC 月分区表（迁移 001–015），通过 uuid5 全局去重关联 aidc 归档与 LiteLLM SpendLog。维护 list_cost、gateway_cost、billed_cost、reserved_cost 四类 fail-closed 成本口径，支持按 org/team/principal 原币种（CNY/USD）对账、月结锁账（aidc-statement-close/v1），并导出 FOCUS 1.4 列映射的 CSV 草案，AI token 明细放在 x_ 扩展列；遇混币种或未核销贷项凭证将以 exit code 2 拒绝导出。草案尚未正式出件。'
      : 'aidc-finops (:8090) is a strictly read-only ledger backed by UTC monthly-partitioned PostgreSQL 16 tables (migrations 001–015). It deduplicates events via uuid5, correlates archive & SpendLog rows across 4 fail-closed cost bases (list_cost, gateway_cost, billed_cost, reserved_cost), seals monthly closes, and exports draft FOCUS 1.4 column-mapping CSVs (exiting 2 on mixed currencies or unclosed invoice credits); the draft has not been formally released.';
  }
  if (lower.includes('rsi') || lower.includes('g0') || lower.includes('g6') || lower.includes('门禁') || lower.includes('gate')) {
    return isZh
      ? 'aidc-rsi-poc 采用 Brain → Hands → Feet (:4000) → Memory (Mem0 user_id 隔离) → Gateway (:4100) 五层解耦架构。只有当 G0（工作区与 aidc-lab clean）、G1（:4100 就绪）、G2（零核心 diff）、G3（Mem0 user_id 隔离）、G4（禁 cmem.ai）、G5（aidc-score/v1 gate=pass）、G6（run_id 幂等）全部通过且显式指定 --allow-write 时，才原子更新 policy/policy.md。24 组配对基准已固化、90 项测试通过；CONDITIONAL GO 是 2026-11-05 对小范围内部试用的结论，标定、propose()、配额和限流等缺口仍未补齐，千席大规模开放前为 NO-GO。'
      : 'aidc-rsi-poc isolates Brain → Hands → Feet (:4000) → Memory (Mem0 filters.user_id) → Gateway (:4100). Policy writeback requires all gates G0–G6 passing plus explicit --allow-write. With 24 frozen task pairs and 90 passing tests, CONDITIONAL GO was granted for a small internal trial on 2026-11-05; calibration, propose(), quotas, and rate limiting remain open, and status is NO-GO for thousands of users until they land.';
  }
  if (lower.includes('memory') || lower.includes('记忆') || lower.includes('checkpoint') || lower.includes('mcp') || lower.includes('检查点')) {
    return isZh
      ? 'session-memory-poc 包含两部分：1）claude-mem 15.9.0（:37701）+ Mem0 OSS（BAAI/bge-small-en-v1.5 + Qdrant）双轨旁路；2）V5 跨端 SessionCheckpoint v1（SQLite 0700/0600 + CAS generation 锁），在 resume 时重新校验 Git commit、blob OID、文件 SHA-256 与切片 SHA-256，陈旧引用剥离事实并退出码 2。其 stdio MCP 适配器（protocol 2025-06-18）默认只读，六轮双向交接与 60+43 项验证固定在 Claude Code 2.1.267 ↔ Pi 1.6.0。'
      : 'session-memory-poc combines dual-track claude-mem 15.9.0 (:37701) + Mem0 OSS (Qdrant + bge-small) with V5 Git-verified SessionCheckpoint v1 (SQLite CAS generation lock). On resume it re-verifies commit, blob OID, file SHA-256, and slice SHA-256 (exiting 2 on stale refs). Its stdio MCP server (2025-06-18, read-only default) passed 6-round Claude Code 2.1.267 ↔ Pi 1.6.0 handoffs and 60+43 checks.';
  }
  if (lower.includes('redline') || lower.includes('红线') || lower.includes('4100') || lower.includes('hermes')) {
    return isZh
      ? 'superaidc 四大 HARD 架构红线：1）aidc-engine（:4000）承接六层路由与证据，严禁把路由逻辑下沉到 LiteLLM；2）LiteLLM（:4100）仅作模型转发网关，严禁承载 Lane/RSI/Brain；3）Brain/RSI 外环仅只读消费质量报告并通过 :4100 调模型，严禁进入主链路或修改 LiteLLM 路由表；4）Hermes memory 本地目录只读观察，严禁任何仓库运维脚本编辑或清理。'
      : 'Four HARD org redlines: (1) Keep six-layer routing in aidc-engine (:4000), never push down into LiteLLM; (2) LiteLLM (:4100) is gateway-only, never hosts routing/Lane/RSI/Brain; (3) Brain/RSI outer loop never enters aidc-engine main path or mutates LiteLLM routing tables; (4) Hermes memory is read-only and never modified/cleared by org scripts.';
  }
  return isZh
    ? 'SuperAIDC 由核心六层路由引擎 aidc-lab（:4000）、纯网关 LiteLLM（:4100）、只读成本账本 aidc-finops（:8090）、外环门控 aidc-rsi-poc（G0–G6）以及跨端记忆 session-memory-poc（V5 Checkpoints + MCP）构成。实测对比全量 Plan 节省 77%–91% 成本且盲评质量持平（4.60 vs 4.57）。你可以尝试询问“六层路由分别是哪六层？”、“FinOps 口径”、“G0–G6 门禁”或“HARD 红线”。'
    : 'SuperAIDC unifies the aidc-lab six-layer routing engine (:4000), LiteLLM gateway (:4100), read-only aidc-finops ledger (:8090), G0–G6 aidc-rsi-poc outer loop, and session-memory-poc (V5 Git checkpoints + stdio MCP), delivering 77%–91% cost savings at 4.60/5 blind quality. Try asking about "six layers", "FinOps FOCUS", "G0–G6 gates", or "HARD redlines".';
}

export function buildPageMarkdown(pageId: PageId, lang: Lang): string {
  const meta = PAGE_META[pageId];
  const toc = PAGE_TOC[pageId];
  const lines = [
    `# ${meta.title[lang]}`,
    '',
    meta.subtitle[lang],
    '',
    '## Sections',
    ...toc.map((t) => `- ${t.label[lang]} (#${t.id})`),
    '',
    'Source: https://github.com/superaidc',
  ];
  return lines.join('\n');
}
