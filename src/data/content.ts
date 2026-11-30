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

const PRODUCT_LABELS = {
  engine: { zh: '智能路由', en: 'Intelligent Routing' },
  finops: { zh: '成本智能', en: 'Cost Intelligence' },
  memory: { zh: '自适应记忆', en: 'Adaptive Memory' },
  rsi: { zh: '策略实验室', en: 'Policy Lab' },
  gateway: { zh: '模型网关', en: 'Model Gateway' },
} as const;

export const ANNOUNCEMENT: BiText = {
  zh: `${PRODUCT_LABELS.engine.zh}实测：对比全量 Plan 节省 77%–91% 成本，盲评质量 4.60/5 → 查看基准详情`,
  en: `${PRODUCT_LABELS.engine.en} benchmarks: 77%–91% savings vs all-plan at 4.60/5 blind quality → View benchmarks`,
};

export const TOP_TABS: { id: PageId; label: BiText }[] = [
  { id: 'overview', label: { zh: '能力总览', en: 'Overview' } },
  { id: 'engine', label: PRODUCT_LABELS.engine },
  { id: 'finops', label: PRODUCT_LABELS.finops },
  { id: 'rsi', label: PRODUCT_LABELS.rsi },
  { id: 'memory', label: PRODUCT_LABELS.memory },
  { id: 'api', label: { zh: '红线与接口', en: 'Redlines & API' } },
];

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    title: { zh: '体系概览', en: 'Get Started' },
    items: [
      {
        id: 'overview',
        label: { zh: 'SuperAIDC 能力总览', en: 'SuperAIDC Overview' },
      },
      {
        id: 'overview',
        anchor: 'how-it-works',
        label: { zh: '智能能力如何协同', en: 'How SuperAIDC works' },
      },
      {
        id: 'overview',
        anchor: 'get-started',
        label: { zh: '快速部署与接入', en: 'Get started' },
      },
    ],
  },
  {
    title: PRODUCT_LABELS.engine,
    items: [
      {
        id: 'engine',
        label: PRODUCT_LABELS.engine,
      },
      {
        id: 'engine',
        anchor: 'benchmarks',
        label: { zh: '成本与质量实测基准', en: 'Cost & Quality Benchmarks' },
      },
      {
        id: 'engine',
        anchor: 'v5-scale',
        label: { zh: '多端验证与规模就绪度', en: 'Multi-Client & Scale Readiness' },
      },
    ],
  },
  {
    title: { zh: '独立产品能力', en: 'Independent Capabilities' },
    items: [
      {
        id: 'finops',
        label: PRODUCT_LABELS.finops,
      },
      {
        id: 'rsi',
        label: PRODUCT_LABELS.rsi,
      },
      {
        id: 'memory',
        label: PRODUCT_LABELS.memory,
      },
    ],
  },
  {
    title: { zh: '平台规范与接口', en: 'Platform & Contracts' },
    items: [
      {
        id: 'api',
        label: { zh: 'HARD 架构红线与接口', en: 'Redlines, API, MCP & CLI' },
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
    { id: 'bypass-subsystems', label: { zh: '独立产品能力', en: 'Independent capabilities' } },
    { id: 'get-started', label: { zh: '快速开始', en: 'Get started' } },
    { id: 'benchmarks', label: { zh: '基准与成本证据', en: 'Benchmarks & costs' } },
    { id: 'api-access', label: { zh: 'API、MCP 与 CLI 接入', en: 'Access via API, MCP & CLI' } },
    { id: 'redlines', label: { zh: '架构红线与当前状态', en: 'Redlines & readiness' } },
    { id: 'faq', label: { zh: '常见问题', en: 'FAQ' } },
  ],
  engine: [
    { id: 'hero', label: PRODUCT_LABELS.engine },
    { id: 'layers', label: { zh: 'L1–L6 逐层解析', en: 'L1–L6 Pipeline' } },
    { id: 'aliases', label: { zh: '双协议与模型别名', en: 'Aliases & Ingress' } },
    { id: 'benchmarks', label: { zh: 'P4–P11 实测基准', en: 'P4–P11 Benchmarks' } },
    { id: 'v5-scale', label: { zh: '多端验证与规模就绪度', en: 'Multi-Client & Scale Readiness' } },
  ],
  finops: [
    { id: 'hero', label: PRODUCT_LABELS.finops },
    { id: 'cost-bases', label: { zh: '4 类 fail-closed 口径', en: '4 Cost Bases' } },
    { id: 'schema', label: { zh: 'PostgreSQL 16 分区表', en: 'PG 16 Partitioned Schema' } },
    { id: 'focus', label: { zh: '月结与 FOCUS 1.4 导出', en: 'Close & FOCUS 1.4' } },
  ],
  rsi: [
    { id: 'hero', label: PRODUCT_LABELS.rsi },
    { id: 'five-layers', label: { zh: '五层解耦架构', en: '5-Layer Decoupling' } },
    { id: 'gates', label: { zh: 'G0–G6 门禁清单', en: 'G0–G6 Gates' } },
    { id: 'paired-eval', label: { zh: '配对评估与准入状态', en: 'Paired Eval & Readiness' } },
  ],
  memory: [
    { id: 'hero', label: PRODUCT_LABELS.memory },
    { id: 'dual-track', label: { zh: 'claude-mem + Mem0 双轨', en: 'Dual-Track Bypass' } },
    { id: 'checkpoints', label: { zh: 'SessionCheckpoint v1', en: 'SessionCheckpoint v1' } },
    { id: 'mcp', label: { zh: 'Stdio MCP 与交接实测', en: 'Stdio MCP & Handoff' } },
  ],
  api: [
    { id: 'hero', label: { zh: '红线与接口规范', en: 'Redlines & Interfaces' } },
    { id: 'hard-redlines', label: { zh: '四大 HARD 架构红线', en: '4 HARD Redlines' } },
    { id: 'endpoints', label: { zh: 'HTTP / CLI / MCP 清单', en: 'HTTP / CLI / MCP Index' } },
    { id: 'repos', label: { zh: '能力职责', en: 'Capability Responsibilities' } },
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
      zh: `为什么不把${PRODUCT_LABELS.engine.zh}、Lane 或${PRODUCT_LABELS.rsi.zh}逻辑直接写进${PRODUCT_LABELS.gateway.zh}？`,
      en: `Why are ${PRODUCT_LABELS.engine.en}, lanes, and ${PRODUCT_LABELS.rsi.en} kept out of ${PRODUCT_LABELS.gateway.en}?`,
    },
    answer: {
      zh: `根据 HARD 架构红线，${PRODUCT_LABELS.gateway.zh}仅负责 OpenAI 兼容转发、Virtual Keys 虚拟密钥与上游模型映射。将${PRODUCT_LABELS.engine.zh}或${PRODUCT_LABELS.rsi.zh}逻辑下沉至网关会破坏证据归档（p4-1 JSONL）、双协议精细语义与独立能力可回滚性；两项能力必须严格解耦。`,
      en: `Under the HARD architectural redlines, ${PRODUCT_LABELS.gateway.en} handles only OpenAI-compatible forwarding, virtual keys, and upstream model mapping. Moving ${PRODUCT_LABELS.engine.en} or ${PRODUCT_LABELS.rsi.en} logic into the gateway would compromise p4-1 JSONL evidence archiving, dual-protocol semantics, and independent rollback; the capabilities must remain strictly decoupled.`,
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
      zh: `${PRODUCT_LABELS.finops.zh}如何处理多币种对账和未归属流量？会拦截线上请求吗？`,
      en: `How does ${PRODUCT_LABELS.finops.en} handle multi-currency reconciliation and unattributed traffic? Can it block requests?`,
    },
    answer: {
      zh: `${PRODUCT_LABELS.finops.zh}是纯粹的只读账本，永不代理模型流量也不做预算熔断（预算控制归属${PRODUCT_LABELS.gateway.zh} Virtual Keys）。缺失归属的流量落入 unattributed 桶；4 类成本口径均采用 fail-closed 机制。FOCUS 1.4 导出目前是列映射草案，尚未正式出件；同聚合组混币种、存在待关联调用或未核销采购贷项凭证时以 exit code 2 拒绝导出。`,
      en: `${PRODUCT_LABELS.finops.en} is a strictly read-only ledger—it never proxies traffic or circuit-breaks budgets (handled by ${PRODUCT_LABELS.gateway.en} Virtual Keys). Unmatched attribution lands in an unattributed bucket; all 4 cost bases are fail-closed. The FOCUS 1.4 export is a draft column mapping and has not been formally released; it exits with code 2 on mixed currencies, pending call correlations, or unclosed invoice credits.`,
    },
    links: [
      {
        label: { zh: `深入了解${PRODUCT_LABELS.finops.zh}`, en: `Inspect ${PRODUCT_LABELS.finops.en}` },
        pageId: 'finops',
      },
    ],
  },
  {
    id: 'readiness-v5',
    question: {
      zh: '当前多端验证与千席规模部署的真实就绪度如何？',
      en: 'What is the verified readiness status for multi-client use and 1,000-seat rollout?',
    },
    answer: {
      zh: `核心证据链已通过多端验证：Claude Code 2.1.267 / Pi 1.5.2 / OpenCode 2.3.0 通过全部 44 项检查；${PRODUCT_LABELS.memory.zh}完成 6 轮 Claude Code ↔ Pi 双向交接；${PRODUCT_LABELS.rsi.zh}的 CONDITIONAL GO 是 2026-11-05 对小范围内部试用的结论。容量分三种状态：千席隔离短压只用于诊断，20 req/s 一次（901 发起 / 696 完成）因${PRODUCT_LABELS.gateway.zh}镜像 VM 全局 OOM 中断，容量门保持关闭；千席规模按冻结的放量条件逐档评审，尚未开始。v1.112.0-rc.1 的原生周期计数仍为 blocked_native_utc，大规模开放前为 NO-GO。`,
      en: `Core evidence passed 44 checks across Claude Code 2.1.267, Pi 1.5.2, and OpenCode 2.3.0; ${PRODUCT_LABELS.memory.en} passed 6-round Claude Code ↔ Pi handoffs; ${PRODUCT_LABELS.rsi.en} received CONDITIONAL GO for a small internal trial on 2026-11-05. Capacity has three states: the isolated 1,000-seat short load is diagnostic only, and its 20 req/s run (901 initiated / 696 completed) was cut short by ${PRODUCT_LABELS.gateway.en} VM OOM, so the capacity gate stays closed; 1,000-seat rollout is reviewed stage by stage against frozen conditions and has not started. Billing-period native counters remain blocked_native_utc on v1.112.0-rc.1, keeping mass rollout NO-GO.`,
    },
    links: [
      {
        label: { zh: '查看多端与千席压测记录', en: 'View multi-client & scale findings' },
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
    title: { zh: 'SuperAIDC 智能能力总览', en: 'SuperAIDC Capability Overview' },
    category: { zh: '总览', en: 'Overview' },
    snippet: {
      zh: `${PRODUCT_LABELS.engine.zh} + ${PRODUCT_LABELS.gateway.zh} + ${PRODUCT_LABELS.finops.zh} / ${PRODUCT_LABELS.memory.zh} / ${PRODUCT_LABELS.rsi.zh}`,
      en: `${PRODUCT_LABELS.engine.en} + ${PRODUCT_LABELS.gateway.en} + ${PRODUCT_LABELS.finops.en} / ${PRODUCT_LABELS.memory.en} / ${PRODUCT_LABELS.rsi.en}`,
    },
    keywords: 'superaidc overview architecture l1 l6 4000 4100',
  },
  {
    id: 's-layers',
    pageId: 'engine',
    anchor: 'layers',
    title: {
      zh: `${PRODUCT_LABELS.engine.zh} L1–L6 路由流水线`,
      en: `${PRODUCT_LABELS.engine.en}: L1–L6 Routing Pipeline`,
    },
    category: PRODUCT_LABELS.engine,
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
    title: {
      zh: `${PRODUCT_LABELS.finops.zh}只读成本账本 & FOCUS 1.4`,
      en: `${PRODUCT_LABELS.finops.en}: Read-Only Cost Ledger & FOCUS 1.4`,
    },
    category: PRODUCT_LABELS.finops,
    snippet: {
      zh: 'PG 16 UTC 月分区、4 类 fail-closed 成本口径、月结锁账、FOCUS 1.4 列映射草案导出',
      en: 'PG 16 UTC monthly partitions, 4 fail-closed cost bases, monthly close, draft FOCUS 1.4 column mapping',
    },
    keywords: 'finops 8090 focus 1.4 1.5 postgresql list_cost gateway_cost billed_cost reserved_cost',
  },
  {
    id: 's-rsi',
    pageId: 'rsi',
    title: {
      zh: `${PRODUCT_LABELS.rsi.zh} G0–G6 门控`,
      en: `${PRODUCT_LABELS.rsi.en}: G0–G6 Gates`,
    },
    category: PRODUCT_LABELS.rsi,
    snippet: {
      zh: 'Brain/Hands/Feet/Memory/Gateway 五层解耦、24 组固化任务、2026-11-05 小范围试用 CONDITIONAL GO',
      en: '5-layer decoupled loop, G0-G6 fail-closed gates, 24 paired tasks, CONDITIONAL GO for a small trial on 2026-11-05',
    },
    keywords: 'rsi g0 g1 g2 g3 g4 g5 g6 loop_once mem0 policy conditional go',
  },
  {
    id: 's-memory',
    pageId: 'memory',
    title: {
      zh: `${PRODUCT_LABELS.memory.zh}与跨端检查点`,
      en: `${PRODUCT_LABELS.memory.en} & Cross-Client Checkpoints`,
    },
    category: PRODUCT_LABELS.memory,
    snippet: {
      zh: 'claude-mem + Mem0 双轨；SessionCheckpoint v1 Git 校验与 stdio MCP',
      en: 'claude-mem + Mem0; Git-verified SessionCheckpoint v1 & stdio MCP 2025-06-18',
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
      zh: `${PRODUCT_LABELS.engine.zh} / ${PRODUCT_LABELS.gateway.zh} / ${PRODUCT_LABELS.rsi.zh} / ${PRODUCT_LABELS.memory.zh}严格隔离边界`,
      en: `${PRODUCT_LABELS.engine.en} / ${PRODUCT_LABELS.gateway.en} / ${PRODUCT_LABELS.rsi.en} / ${PRODUCT_LABELS.memory.en} strict isolation`,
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
      zh: '面向每一次 AI 请求的智能能力层',
      en: 'One intelligent layer for every AI request',
    },
    subtitle: {
      zh: '在质量、速度与成本之间为每次请求做出可验证的选择，并让成本、记忆与策略能力保持独立、可观测。',
      en: 'Route every request with the right balance of quality, speed, and cost while keeping supporting capabilities independent and observable.',
    },
  },
  engine: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '核心能力', en: 'Core Capability' },
      PRODUCT_LABELS.engine,
    ],
    title: PRODUCT_LABELS.engine,
    subtitle: {
      zh: '单进程流水线实现的六阶段推理调度与证据采集系统：统一接入 Anthropic (/v1/messages) 与 OpenAI (/v1/chat/completions) 双协议，在 40ms 级别开销内完成特征提取、规则评分、缓存标记、双车道调度与回程质量升级。',
      en: 'A single-pipeline six-stage routing engine over Anthropic (/v1/messages) and OpenAI (/v1/chat/completions) ingress. Executes feature extraction, explainable scoring, cache classification, dual-lane queueing, context preservation, and return quality escalation with ~40ms p95 overhead.',
    },
  },
  finops: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '独立能力', en: 'Independent Capabilities' },
      PRODUCT_LABELS.finops,
    ],
    title: PRODUCT_LABELS.finops,
    subtitle: {
      zh: `${PRODUCT_LABELS.finops.zh}是只读成本核算与任务监控能力：基于 PostgreSQL 16 UTC 月分区账本，以 fail-closed 四口径模型进行组织/团队/主体的原币种对账、月度锁账与 FOCUS 1.4 列映射草案导出。`,
      en: `${PRODUCT_LABELS.finops.en} provides read-only cost accounting and task monitoring through UTC monthly-partitioned PostgreSQL 16 tables, 4 fail-closed cost bases, original-currency reconciliation, monthly statement closes, and draft FOCUS 1.4 column-mapping CSV exports.`,
    },
  },
  rsi: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '独立能力', en: 'Independent Capabilities' },
      PRODUCT_LABELS.rsi,
    ],
    title: PRODUCT_LABELS.rsi,
    subtitle: {
      zh: `${PRODUCT_LABELS.rsi.zh}是独立运行的五层解耦递归自我改进（RSI）能力：仅只读消费引擎归档并通过${PRODUCT_LABELS.gateway.zh}调用模型，只有 G0–G6 七道门禁全部通过且显式传入 --allow-write 时才原子写回 policy.md。`,
      en: `${PRODUCT_LABELS.rsi.en} is a standalone five-layer Recursive Self-Improvement (RSI) capability. It reads engine quality reports strictly read-only, routes model calls exclusively through ${PRODUCT_LABELS.gateway.en}, and writes policy.md atomically only when all G0–G6 gates pass with explicit --allow-write.`,
    },
  },
  memory: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '独立能力', en: 'Independent Capabilities' },
      PRODUCT_LABELS.memory,
    ],
    title: PRODUCT_LABELS.memory,
    subtitle: {
      zh: `${PRODUCT_LABELS.memory.zh}结合 claude-mem 会话观测与 Mem0 用户画像，并提供经 Git 内容校验的跨客户端显式检查点（SessionCheckpoint v1）与只读 stdio MCP 适配器。`,
      en: `${PRODUCT_LABELS.memory.en} combines claude-mem session observation with Mem0 OSS user profiles, plus Git-verified cross-client checkpoints (SessionCheckpoint v1) and a read-only-by-default stdio MCP server.`,
    },
  },
  api: {
    breadcrumb: [
      { zh: '文档', en: 'Docs' },
      { zh: '平台规范', en: 'Platform Contracts' },
      { zh: '红线与接口清单', en: 'Redlines & Interfaces' },
    ],
    title: {
      zh: '架构红线与接口清单',
      en: 'HARD Redlines & Interfaces',
    },
    subtitle: {
      zh: '定义各项智能能力必须遵守的四条不可逾越边界，以及 HTTP/CLI/MCP 接口契约与职责分工。',
      en: 'Authoritative architectural boundaries for SuperAIDC capabilities, plus HTTP/CLI/MCP contracts and responsibility boundaries.',
    },
  },
};

export function answerAiQuestion(q: string, lang: Lang): string {
  const lower = q.toLowerCase();
  const isZh = lang === 'zh';

  if (lower.includes('intelligent routing') || lower.includes('智能路由') || lower.includes('l1') || lower.includes('l2') || lower.includes('六层') || lower.includes('six') || lower.includes('layer') || lower.includes('路由')) {
    return isZh
      ? `${PRODUCT_LABELS.engine.zh}以单管道流水线执行六个阶段：L1 特征提取（双协议归一 + hint header）→ L2 复杂度分类（rules_v1 无状态 0–100 评分：<20 fast、20–84 work、≥85 plan，Plan 模式锁死 hardest）→ L3 缓存分类（cold/warm 与 cache_control 计数）→ L4 双车道队列（Fast 直通 vs Slow 并发=2 信号量队列 + 超时 20s 降级）→ L5 上下文证据（量化并保留 30k+ 提示词缓存，P5 实验已否决 trim/dedupe）→ L6 回程处理（429/5xx/empty_output/parse_error 触发 fast→work→plan 自动升级并逐次独立归档）。`
      : `${PRODUCT_LABELS.engine.en} implements six pipeline stages: L1 Feature Extraction → L2 Classifier (rules_v1 0–100: <20 fast, 20–84 work, >=85 plan; Plan mode locks hardest) → L3 Cache Classification (cold/warm + cache_control breakpoints) → L4 Dual-Lane Queue (Fast direct vs Slow semaphore=2 with 20s wait & 1-step degradation) → L5 Context Evidence (preserves 30k+ prompt caches; trim/dedupe rejected in P5) → L6 Return Gate (429/5xx/empty/parse retry & escalation fast→work→plan with independent attempt archiving).`;
  }
  if (lower.includes('cost intelligence') || lower.includes('成本智能') || lower.includes('finops') || lower.includes('成本') || lower.includes('focus') || lower.includes('8090') || lower.includes('账本')) {
    return isZh
      ? `${PRODUCT_LABELS.finops.zh}是只读账本，基于 PostgreSQL 16 UTC 月分区表（迁移 001–015），通过 uuid5 全局去重关联路由归档与${PRODUCT_LABELS.gateway.zh} SpendLog。维护 list_cost、gateway_cost、billed_cost、reserved_cost 四类 fail-closed 成本口径，支持按 org/team/principal 原币种（CNY/USD）对账、月结锁账（aidc-statement-close/v1），并导出 FOCUS 1.4 列映射的 CSV 草案，AI token 明细放在 x_ 扩展列；遇混币种或未核销贷项凭证将以 exit code 2 拒绝导出。草案尚未正式出件。`
      : `${PRODUCT_LABELS.finops.en} is a strictly read-only ledger backed by UTC monthly-partitioned PostgreSQL 16 tables (migrations 001–015). It deduplicates events via uuid5, correlates routing archive & ${PRODUCT_LABELS.gateway.en} SpendLog rows across 4 fail-closed cost bases (list_cost, gateway_cost, billed_cost, reserved_cost), seals monthly closes, and exports draft FOCUS 1.4 column-mapping CSVs (exiting 2 on mixed currencies or unclosed invoice credits); the draft has not been formally released.`;
  }
  if (lower.includes('policy lab') || lower.includes('策略实验室') || lower.includes('rsi') || lower.includes('g0') || lower.includes('g6') || lower.includes('门禁') || lower.includes('gate')) {
    return isZh
      ? `${PRODUCT_LABELS.rsi.zh}采用 Brain → Hands → Feet（${PRODUCT_LABELS.engine.zh}）→ Memory（Mem0 user_id 隔离）→ Gateway（${PRODUCT_LABELS.gateway.zh}）五层解耦架构。只有当 G0（工作区 clean）、G1（${PRODUCT_LABELS.gateway.zh}就绪）、G2（零核心 diff）、G3（Mem0 user_id 隔离）、G4（禁 cmem.ai）、G5（aidc-score/v1 gate=pass）、G6（run_id 幂等）全部通过且显式指定 --allow-write 时，才原子更新 policy/policy.md。24 组配对基准已固化、90 项测试通过；CONDITIONAL GO 是 2026-11-05 对小范围内部试用的结论，标定、propose()、配额和限流等缺口仍未补齐，千席大规模开放前为 NO-GO。`
      : `${PRODUCT_LABELS.rsi.en} isolates Brain → Hands → Feet (${PRODUCT_LABELS.engine.en}) → Memory (Mem0 filters.user_id) → Gateway (${PRODUCT_LABELS.gateway.en}). Policy writeback requires all gates G0–G6 passing plus explicit --allow-write. With 24 frozen task pairs and 90 passing tests, CONDITIONAL GO was granted for a small internal trial on 2026-11-05; calibration, propose(), quotas, and rate limiting remain open, and status is NO-GO for thousands of users until they land.`;
  }
  if (lower.includes('adaptive memory') || lower.includes('自适应记忆') || lower.includes('memory') || lower.includes('记忆') || lower.includes('checkpoint') || lower.includes('mcp') || lower.includes('检查点')) {
    return isZh
      ? `${PRODUCT_LABELS.memory.zh}包含两部分：1）claude-mem 15.9.0 + Mem0 OSS（BAAI/bge-small-en-v1.5 + Qdrant）双轨记忆；2）跨端 SessionCheckpoint v1（SQLite 0700/0600 + CAS generation 锁），在 resume 时重新校验 Git commit、blob OID、文件 SHA-256 与切片 SHA-256，陈旧引用剥离事实并退出码 2。其 stdio MCP 适配器（protocol 2025-06-18）默认只读，六轮双向交接与 60+43 项验证固定在 Claude Code 2.1.267 ↔ Pi 1.6.0。`
      : `${PRODUCT_LABELS.memory.en} combines dual-track claude-mem 15.9.0 + Mem0 OSS (Qdrant + bge-small) with Git-verified SessionCheckpoint v1 (SQLite CAS generation lock). On resume it re-verifies commit, blob OID, file SHA-256, and slice SHA-256 (exiting 2 on stale refs). Its stdio MCP server (2025-06-18, read-only default) passed 6-round Claude Code 2.1.267 ↔ Pi 1.6.0 handoffs and 60+43 checks.`;
  }
  if (lower.includes('redline') || lower.includes('红线') || lower.includes('4100') || lower.includes('hermes')) {
    return isZh
      ? `${PRODUCT_LABELS.engine.zh}、${PRODUCT_LABELS.gateway.zh}、${PRODUCT_LABELS.rsi.zh}与${PRODUCT_LABELS.memory.zh}遵循四大 HARD 架构红线：1）${PRODUCT_LABELS.engine.zh}承接六层路由与证据，严禁把路由逻辑下沉到${PRODUCT_LABELS.gateway.zh}；2）${PRODUCT_LABELS.gateway.zh}仅作模型转发，严禁承载 Lane/RSI/Brain；3）${PRODUCT_LABELS.rsi.zh}仅只读消费质量报告并通过${PRODUCT_LABELS.gateway.zh}调模型，严禁进入主链路或修改网关路由表；4）记忆本地目录只读观察，严禁任何运维脚本编辑或清理。`
      : `${PRODUCT_LABELS.engine.en}, ${PRODUCT_LABELS.gateway.en}, ${PRODUCT_LABELS.rsi.en}, and ${PRODUCT_LABELS.memory.en} follow four HARD redlines: (1) Keep six-layer routing and evidence in ${PRODUCT_LABELS.engine.en}, never push routing down into ${PRODUCT_LABELS.gateway.en}; (2) ${PRODUCT_LABELS.gateway.en} is forwarding-only and never hosts routing/Lane/RSI/Brain; (3) ${PRODUCT_LABELS.rsi.en} consumes quality reports read-only, calls models through ${PRODUCT_LABELS.gateway.en}, and never enters the main path or mutates gateway routing tables; (4) local memory directories are read-only and never modified or cleared by operational scripts.`;
  }
  return isZh
    ? `${PRODUCT_LABELS.engine.zh}、${PRODUCT_LABELS.finops.zh}、${PRODUCT_LABELS.memory.zh}与${PRODUCT_LABELS.rsi.zh}共同构成 SuperAIDC 的智能能力层，并由${PRODUCT_LABELS.gateway.zh}提供纯模型转发。实测对比全量 Plan 节省 77%–91% 成本且盲评质量持平（4.60 vs 4.57）。你可以尝试询问“智能路由的六个阶段”、“成本智能口径”、“G0–G6 门禁”或“HARD 红线”。`
    : `${PRODUCT_LABELS.engine.en}, ${PRODUCT_LABELS.finops.en}, ${PRODUCT_LABELS.memory.en}, and ${PRODUCT_LABELS.rsi.en} form SuperAIDC's intelligent capability layer, with ${PRODUCT_LABELS.gateway.en} providing model forwarding and 77%–91% cost savings at 4.60/5 blind quality. Try asking about "Intelligent Routing layers", "Cost Intelligence FOCUS", "G0–G6 gates", or "HARD redlines".`;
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
