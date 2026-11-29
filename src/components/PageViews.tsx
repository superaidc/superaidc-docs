import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  LifeBuoy,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  MAIN_FAQS,
  PAGE_META,
  PAGE_ORDER,
  PAGE_TOC,
  SPEC_TABS,
} from '../data/content';
import type { Lang, PageId } from '../types';
import { AccordionSpecViewer, FaqSection } from './AccordionSpecs';
import { ArchitectureSvg } from './ArchitectureSvg';
import { Callout, CopyPageButton, CornerBox, CornerTable, GitHubIcon } from './CornerBox';
import { InteractiveHeroDemo } from './InteractiveHeroDemo';
import { StepTimeline } from './StepTimeline';

interface PageViewsProps {
  lang: Lang;
  pageId: PageId;
  onNavigatePage: (page: PageId, anchor?: string) => void;
  onCopyPageMarkdown: () => void;
  onAskQuestion: (q: string) => void;
}

export const PageViews: React.FC<PageViewsProps> = ({
  lang,
  pageId,
  onNavigatePage,
  onCopyPageMarkdown,
  onAskQuestion,
}) => {
  const isZh = lang === 'zh';
  const meta = PAGE_META[pageId];
  const toc = PAGE_TOC[pageId];
  const [helpfulVote, setHelpfulVote] = useState<'good' | 'bad' | null>(null);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const currentIdx = PAGE_ORDER.indexOf(pageId);
  const prevPage =
    currentIdx > 0 ? PAGE_ORDER[currentIdx - 1] : PAGE_ORDER[PAGE_ORDER.length - 1];
  const nextPage =
    currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : PAGE_ORDER[0];

  const jumpLocal = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileTocOpen(false);
  };

  return (
    <article className="mx-auto w-full max-w-[900px] px-4 pt-6 pb-20 md:px-8 md:pt-10">
      {/* Compact mobile/tablet TOC bar matching Langfuse 769px screenshot */}
      <div className="mb-4 xl:hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between rounded border border-[var(--line-structure)] bg-[var(--surface-chrome)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
        >
          <span>{meta.title[lang]}</span>
          <span className="text-[var(--text-muted)]">
            {isZh ? '本页目录 ⌄' : 'On this page ⌄'}
          </span>
        </button>
        {mobileTocOpen && (
          <div className="mt-1 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] p-2 text-xs shadow-sm">
            {toc.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => jumpLocal(t.id)}
                className="block w-full cursor-pointer rounded px-2 py-1 text-left text-[var(--text-secondary)] hover:bg-[var(--surface-chrome)]"
              >
                {t.label[lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Breadcrumb + Copy Page split button */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[13px] text-[var(--text-muted)]"
        >
          {meta.breadcrumb.map((b, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
              <span
                className={
                  i === meta.breadcrumb.length - 1
                    ? 'font-medium text-[var(--text-primary)]'
                    : ''
                }
              >
                {b[lang]}
              </span>
            </React.Fragment>
          ))}
        </nav>

        <CopyPageButton
          lang={lang}
          onCopyMarkdown={onCopyPageMarkdown}
          onJumpRepoMap={() => onNavigatePage('api', 'repos')}
        />
      </div>

      {/* H1 & Lead */}
      <section id="hero" className="scroll-mt-32">
        <h1 className="text-[30px] font-bold tracking-tight text-[var(--text-primary)] sm:text-[34px]">
          {meta.title[lang]}
        </h1>
        <p className="mt-3 text-[16px] leading-[1.7] text-[var(--text-secondary)]">
          {meta.subtitle[lang]}
        </p>
      </section>

      {/* Page-specific body */}
      {pageId === 'overview' && (
        <>
          <InteractiveHeroDemo lang={lang} onNavigatePage={onNavigatePage} />

          {/* Section 1: How SuperAIDC works */}
          <section id="how-it-works" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? 'SuperAIDC 如何工作' : 'How SuperAIDC works'}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh ? (
                <>
                  主链路服务 <code className="inline-code">aidc-engine</code>（
                  <code className="inline-code">:4000</code>）以单进程六阶段流水线承接{' '}
                  <code className="inline-code">/v1/messages</code>（Anthropic）与{' '}
                  <code className="inline-code">/v1/chat/completions</code>（OpenAI）双协议请求，并将纯粹的模型转发交由{' '}
                  <code className="inline-code">LiteLLM</code>（
                  <code className="inline-code">:4100</code>
                  ）完成；成本账本、会话记忆与自我改进均以只读或外环旁路方式独立运行。
                </>
              ) : (
                <>
                  The main ingress <code className="inline-code">aidc-engine</code> (
                  <code className="inline-code">:4000</code>) runs a single-pipeline six-stage
                  decision flow across dual-protocol{' '}
                  <code className="inline-code">/v1/messages</code> (Anthropic) and{' '}
                  <code className="inline-code">/v1/chat/completions</code> (OpenAI) traffic,
                  forwarding exclusively to <code className="inline-code">LiteLLM</code> (
                  <code className="inline-code">:4100</code>) while FinOps, session memory, and
                  RSI execute as strictly decoupled bypass systems.
                </>
              )}
            </p>

            <CornerTable
              headers={
                isZh
                  ? ['层级', '模块位置', '核心职责与工程阈值']
                  : ['Layer', 'Implementation', 'Responsibility & Thresholds']
              }
              rows={[
                [
                  <span className="font-mono">L1 {isZh ? '特征提取' : 'Features'}</span>,
                  <code className="inline-code">features.py</code>,
                  isZh
                    ? '双协议请求归一化，提取消息轮次、工具数、代码占比、Plan 模式信号及 request_class 提示头。'
                    : 'Dual-protocol normalization; extracts turns, tool count, code ratio, Plan signals, and hint headers.',
                ],
                [
                  <span className="font-mono">L2 {isZh ? '复杂度分类' : 'Classifier'}</span>,
                  <code className="inline-code">classifier.py</code>,
                  isZh
                    ? 'rules_v1 无状态 0–100 评分：<20 → aidc-fast，20–84 → aidc-work，≥85 → aidc-plan；Plan 模式锁定 hardest。'
                    : 'Stateless rules_v1 (0–100): <20 → aidc-fast, 20–84 → aidc-work, ≥85 → aidc-plan; Plan mode locks hardest.',
                ],
                [
                  <span className="font-mono">L3 {isZh ? '缓存分类' : 'Cache'}</span>,
                  <code className="inline-code">pipeline.py</code>,
                  isZh
                    ? 'cold/warm 前缀登记与 cache_control 断点计数，透传缓存读写证据（不做语义缓存）。'
                    : 'Prefix cold/warm registration, cache_control breakpoint counting, and read/write passthrough.',
                ],
                [
                  <span className="font-mono">L4 {isZh ? '双车道队列' : 'Dual-Lane'}</span>,
                  <code className="inline-code">lane_store.py</code>,
                  isZh
                    ? 'Fast 车道直通；Slow 车道信号量并发=2、最大等待 20s，超时触发单步降级（plan→work→fast），支持 Redis。'
                    : 'Fast direct pass vs Slow semaphore=2 (20s wait); timeout triggers 1-step degradation (plan→work→fast); Memory/Redis.',
                ],
                [
                  <span className="font-mono">L5 {isZh ? '上下文证据' : 'Evidence'}</span>,
                  <code className="inline-code">retrieval.py</code>,
                  isZh
                    ? '仅做结构量化与缓存保留（P5 实验证明 trim 虽省 11–13% 字符但会破坏 30k+ 缓存，已否决）。'
                    : 'Structural quantification & cache preservation (trim/dedupe rejected in P5 after breaking 30k-token prompt caches).',
                ],
                [
                  <span className="font-mono">L6 {isZh ? '回程处理' : 'Return Gate'}</span>,
                  <code className="inline-code">pipeline.py</code>,
                  isZh
                    ? '识别 429/5xx/empty_output/parse_error/truncated 并触发 fast→work→plan 升级重试，逐次独立写入 JSONL 归档。'
                    : 'Detects 429/5xx/empty_output/parse_error/truncated; triggers fast→work→plan escalation with per-attempt archiving.',
                ],
              ]}
            />

            <AccordionSpecViewer
              lang={lang}
              title={
                isZh
                  ? '查看六层规则、Archive Schema、RSI 门禁与检查点规范'
                  : 'View default layer rules, archive schema, RSI gates & checkpoints'
              }
              subtitle={
                isZh
                  ? '以下规范直接源自 superaidc 仓库运行配置与数据结构定义，支持快速复制引用。'
                  : 'Deterministic rules, JSONL archive contract, G0–G6 gate guards, and Git-verified checkpoint schemas used across superaidc.'
              }
              tabs={SPEC_TABS}
            />

            <ArchitectureSvg lang={lang} />

            <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh
                ? '通过将实时路由决策收敛在 aidc-engine（:4000），而将成本会计（aidc-finops）、记忆画像（session-memory-poc）与策略迭代（aidc-rsi-poc）隔离为可随时启停的旁路仓库，团队可以在不污染主干推理稳定性的前提下持续验证高阶能力。'
                : 'Keeping synchronous routing strictly inside aidc-engine (:4000) while isolating accounting (aidc-finops), memory/checkpoints (session-memory-poc), and policy evolution (aidc-rsi-poc) into separate bypass repositories lets teams iterate rapidly without risking production traffic.'}
            </p>
          </section>

          {/* Section 2: Decoupled Bypass Subsystems */}
          <section id="bypass-subsystems" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? '解耦旁路与组织仓库矩阵' : 'Decoupled bypass subsystems'}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh
                ? 'SuperAIDC 体系由 1 个核心产品实验室仓库、3 个旁路 PoC 仓库及 1 个组织规范仓库（.github）组成：'
                : 'The SuperAIDC ecosystem spans one core routing engine lab, three decoupled bypass PoC repositories, and an org-level governance repository (.github):'}
            </p>

            <CornerTable
              headers={
                isZh
                  ? ['仓库 / 端口', '核心职责', '关键机制与当前验证状态']
                  : ['Repository / Port', 'Core Responsibility', 'Key Mechanisms & Verification']
              }
              rows={[
                [
                  <button
                    type="button"
                    onClick={() => onNavigatePage('engine')}
                    className="doc-link cursor-pointer font-mono"
                  >
                    aidc-lab (:4000)
                  </button>,
                  isZh ? '六层路由引擎验证实验室' : 'Six-layer routing engine lab',
                  isZh
                    ? '双协议接入、Lane/归档（p4-1）、成本+质量证据闭环；V5 通过 44 项多端证据校验。'
                    : 'Dual-protocol ingress, Lane/archive (p4-1), cost+quality evidence; 44/44 V5 client checks passed.',
                ],
                [
                  <button
                    type="button"
                    onClick={() => onNavigatePage('finops')}
                    className="doc-link cursor-pointer font-mono"
                  >
                    aidc-finops (:8090)
                  </button>,
                  isZh ? 'V5 内部成本核算与任务监控' : 'V5 read-only cost ledger & task monitor',
                  isZh
                    ? 'PG 16 UTC 月分区、uuid5 去重、4 类 fail-closed 口径、月度锁账与 FOCUS 1.4 列映射草案导出。'
                    : 'PG 16 monthly partitions, uuid5 dedup, 4 fail-closed cost bases, close & draft FOCUS 1.4 column-mapping export.',
                ],
                [
                  <button
                    type="button"
                    onClick={() => onNavigatePage('rsi')}
                    className="doc-link cursor-pointer font-mono"
                  >
                    aidc-rsi-poc (外环)
                  </button>,
                  isZh ? 'RSI 递归自我改进旁路' : 'RSI outer-loop bypass PoC',
                  isZh
                    ? 'G0–G6 七道门禁 + Mem0 user_id 隔离 + 24 组配对任务；90 测试通过（2026-11-05 小范围内部试用 CONDITIONAL GO）。'
                    : 'G0–G6 gates + Mem0 user_id isolation + 24 paired tasks; 90 tests passed (CONDITIONAL GO for a small internal trial on 2026-11-05).',
                ],
                [
                  <button
                    type="button"
                    onClick={() => onNavigatePage('memory')}
                    className="doc-link cursor-pointer font-mono"
                  >
                    session-memory-poc
                  </button>,
                  isZh ? '会话记忆与跨端检查点' : 'Session memory & V5 checkpoints',
                  isZh
                    ? 'claude-mem (:37701) + Mem0 双轨，以及 Git 校验的 SessionCheckpoint v1（Claude Code ↔ Pi 6 轮交接）。'
                    : 'claude-mem (:37701) + Mem0 dual track, plus Git-verified SessionCheckpoint v1 (6-round CC ↔ Pi handoff).',
                ],
              ]}
            />

            <Callout variant="warning">
              <p className="font-semibold text-[var(--text-primary)]">
                {isZh
                  ? 'HARD 架构红线（所有仓库强制执行）：'
                  : 'HARD Architectural Redlines (Enforced Org-Wide):'}
              </p>
              <p className="text-[var(--text-secondary)]">
                {isZh
                  ? '严禁把路由或 Lane 逻辑下沉到 LiteLLM（:4100）；严禁 Brain / RSI 外环进入 aidc-engine 主路径或修改 LiteLLM 路由表；严禁任何运维脚本编辑或清理本地 Hermes memory 目录；aidc-finops 永不代理流量或触发预算熔断。'
                  : 'Never push routing or Lane logic down into LiteLLM (:4100); never allow Brain/RSI into the aidc-engine main path or mutate LiteLLM routing tables; never edit/clear Hermes memory from ops scripts; aidc-finops never proxies traffic or circuit-breaks budgets.'}
              </p>
            </Callout>
          </section>

          {/* Section 3: Get started */}
          <section id="get-started" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? '快速开始' : 'Get started'}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh
                ? '按照以下三步在本地或 k3d-aidc 集群启动完整的 SuperAIDC 验证栈：'
                : 'Follow these three steps to stand up the full SuperAIDC routing and bypass verification stack:'}
            </p>

            <StepTimeline
              lang={lang}
              steps={[
                {
                  number: 1,
                  title: isZh
                    ? '暴露并验证 LiteLLM 纯网关 (:4100)'
                    : 'Expose & verify LiteLLM gateway (:4100)',
                  description: (
                    <p>
                      {isZh
                        ? '从 k3d-aidc 集群端口转发 LiteLLM 到本机 4100 端口，并确保仅承载 Virtual Keys、上游模型映射与 OpenAI 兼容转发。'
                        : 'Port-forward LiteLLM from the k3d-aidc cluster to localhost:4100 and confirm readiness before starting routing or bypass workers.'}
                    </p>
                  ),
                  code: `./bin/pf-litellm-4100.sh start\ncurl -sf http://127.0.0.1:4100/health/readiness`,
                  callout: (
                    <Callout variant="info">
                      {isZh
                        ? '客户端统一使用 semantic alias（如 aidc-auto）请求引擎；显式指定 aidc-plan/work/fast 时，除 ENGINE_ROUTE_MODE=auto 外默认按 shadow 模式对照记录。'
                        : 'Clients target semantic alias aidc-auto. Explicit aidc-plan/work/fast requests run in shadow evaluation unless ENGINE_ROUTE_MODE=auto is set.'}
                    </Callout>
                  ),
                },
                {
                  number: 2,
                  title: isZh
                    ? '启动 aidc-lab 六层路由引擎 (:4000 / :8080)'
                    : 'Start the Six-Layer Engine (:4000 / :8080)',
                  description: (
                    <p>
                      {isZh
                        ? '安装 Python 3.11+ 依赖，运行验证脚本与单元测试后拉起 FastAPI 引擎，写入 p4-1 格式 JSONL 归档。'
                        : 'Install Python 3.11+ dependencies, run ./scripts/verify.sh and unit tests, then launch uvicorn with JSONL archive capture enabled.'}
                    </p>
                  ),
                  code: `PYTHON=python3.11 ./scripts/verify.sh\ncd engine && python3 -m unittest discover -s tests -q\nLITELLM_BASE_URL=http://127.0.0.1:4100 ARCHIVE_DIR=./data/archive \\\n  uvicorn app.main:app --port 4000`,
                  callout: (
                    <Callout variant="info">
                      {isZh
                        ? '引擎同时暴露 /v1/messages（Anthropic）与 /v1/chat/completions（OpenAI），并在计费核对时自动消解 Anthropic input_tokens 与 OpenAI prompt_tokens 对缓存读取的口径差异。'
                        : 'Exposes both /v1/messages and /v1/chat/completions while normalizing Anthropic vs OpenAI cache-read token counting differences.'}
                    </Callout>
                  ),
                },
                {
                  number: 3,
                  title: isZh
                    ? '挂载 FinOps 账本、跨端记忆与 RSI 外环'
                    : 'Attach FinOps, Memory & RSI bypasses',
                  description: (
                    <p>
                      {isZh
                        ? '旁路各自独立运行：FinOps 采集归档与 SpendLog 生成 FOCUS 1.4 报表；Session Memory 提供只读 stdio MCP 检查点；RSI 使用固化 24 组配对任务门控演进策略。'
                        : 'Run each bypass independently: FinOps ingests archive & SpendLog for FOCUS 1.4; Session Memory serves read-only stdio MCP checkpoints; RSI validates 24 frozen pairs under G0–G6.'}
                    </p>
                  ),
                  code: `# 1) FinOps ledger & FOCUS 1.4 export\npython -m finops.ingest_aidc && python -m finops.focus_export\n# 2) Cross-client checkpoint MCP (read-only by default)\npython3 scripts/checkpoint_mcp.py\n# 3) RSI paired evaluation & gated loop\npython3 scripts/score-paired.py && python3 scripts/loop_once.py`,
                },
              ]}
            />
          </section>

          {/* Section 4: Benchmarks & cost evidence */}
          <section id="benchmarks" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? '实测基准与成本质量证据' : 'Benchmarks and cost evidence'}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh
                ? '所有数字均来自 aidc-lab（P4–P11 & V5）、aidc-rsi-poc 与 session-memory-poc 仓库内的可复现回归记录与盲评结果：'
                : 'All reported metrics come directly from reproducible evaluation runs and blind reviews inside aidc-lab (P4–P11 & V5), aidc-rsi-poc, and session-memory-poc:'}
            </p>

            <CornerTable
              headers={
                isZh
                  ? ['验证维度', '实测结果', '工程结论与限制']
                  : ['Benchmark', 'Observed Result', 'Takeaway & Caveat']
              }
              rows={[
                [
                  isZh ? '列表价成本节约' : 'List-Price Savings',
                  <span className="font-mono font-semibold">77% – 91%</span>,
                  isZh
                    ? '3 天 52 请求快照降本 90.8%；11 次真实 claude-cli 请求降本 93.4%（对比全量 aidc-plan）。'
                    : '90.8% cheaper on 3-day 52-req snapshot; 93.4% cheaper across 11 real claude-cli runs vs all-plan.',
                ],
                [
                  isZh ? '双盲质量评分 (12 任务)' : 'Blind Quality Review',
                  <span className="font-mono font-semibold">4.60 vs 4.57</span>,
                  isZh
                    ? 'aidc-auto 4.60 持平全量 plan (4.57，处于评审噪声内)，显著优于全量 work (3.70)。'
                    : 'aidc-auto (4.60) matches all-plan (4.57, within judge noise) and beats all-work (3.70).',
                ],
                [
                  isZh ? 'Agentic 工具基准 (P8–P11)' : 'Agentic Suites (P8–P11)',
                  <span className="font-mono font-semibold">16.6× – 19.6×</span>,
                  isZh
                    ? 'P8 20/20、P9 12/12 全通；P11 真实 click #3818 在 30-turn 上限下 fast/work/auto 通过而 plan 0 修改（76 turns 耗资 ¥12.32 = 19.6× work，1,982 回归全通）。'
                    : 'P8 20/20 & P9 12/12 pass; P11 click #3818 passed in 30 turns for auto/work/fast while plan needed 76 turns (¥12.32 = 19.6× work; 1,982 tests pass).',
                ],
                [
                  isZh ? '提示词前缀缓存命中' : 'Prompt Cache Hit Rate',
                  <span className="font-mono font-semibold">89.3% (p50 99.2%)</span>,
                  isZh
                    ? '6 天归档 1,276 条可计算记录均值 89.3%，直接确立 L5 保留缓存、拒绝 trim 的原则。'
                    : '6-day archive across 1,276 computable records averages 89.3% (p50 99.2%).',
                ],
                [
                  isZh ? 'V5 多端证据与检查点' : 'V5 Multi-Client & MCP',
                  <span className="font-mono font-semibold">44 + 103 checks</span>,
                  isZh
                    ? 'aidc-context-v5.zip 在 Claude Code 2.1.267 / Pi 1.5.2 / OpenCode 2.3.0 通过 44 项检验（p95 调度 40.67ms）；memory-poc 完成 6 轮双向交接及 60+43 项测试。'
                    : '44 offline checks across Claude Code 2.1.267, Pi 1.5.2 & OpenCode 2.3.0 (40.67ms dispatch p95); 6-round CC ↔ Pi handoff & 60+43 checks.',
                ],
              ]}
            />

            <Callout variant="warning">
              <p className="font-semibold text-[var(--text-primary)]">
                {isZh
                  ? '坦诚披露当前千席预演与 RSI 准入限制：'
                  : 'Transparent Scale & Readiness Disclosure:'}
              </p>
              <p className="text-[var(--text-secondary)]">
                {isZh
                  ? '1）容量分三种状态：aidc-lab 的千席 k3d-seat 隔离短压只用于诊断，k6 20 req/s 一次（发起 901 / 完成 696）因 LiteLLM 容器 VM 全局 OOM 中断，容量门保持关闭；千席规模按冻结的放量条件逐档评审，尚未开始。LiteLLM v1.112.0-rc.1 处于 blocked_native_utc（无计费周期窗口键、非企业版上限 125 成员）；2）aidc-rsi-poc 校准器修复后在 415 条记录上质量/通过率重标定为 0.245783（calibrated: false），2026-11-05 的小范围内部试用结论为 CONDITIONAL GO，千人开放前仍为 NO-GO。'
                  : '(1) Capacity has three states: the aidc-lab k3d-seat isolated 1,000-seat short load is diagnostic only, and its k6 20 req/s run (901 initiated / 696 completed) was cut short by LiteLLM VM OOM, so the capacity gate stays closed; 1,000-seat rollout is reviewed stage by stage against frozen conditions and has not started. LiteLLM v1.112.0-rc.1 remains blocked_native_utc (missing billing-period window keys & 125-member tier cap); (2) aidc-rsi-poc scorer recalibrated to 0.245783 across 415 records (calibrated: false); the CONDITIONAL GO of 2026-11-05 covers a small internal trial, NO-GO for mass rollout.'}
              </p>
            </Callout>
          </section>

          {/* Section 5: Access via API, MCP & CLI */}
          <section id="api-access" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? '通过 API、MCP 与 CLI 接入' : 'Access via API, MCP, and CLI'}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh ? (
                <>
                  核心推理入口暴露{' '}
                  <code className="inline-code">POST /v1/messages</code>、{' '}
                  <code className="inline-code">POST /v1/chat/completions</code>、{' '}
                  <code className="inline-code">GET /health</code> 与{' '}
                  <code className="inline-code">GET /engine/stats</code>；FinOps 账本提供{' '}
                  <code className="inline-code">GET /v1/summary</code>、{' '}
                  <code className="inline-code">GET /v1/tasks</code> 与{' '}
                  <code className="inline-code">finops.focus_export</code>；跨端记忆提供符合{' '}
                  <code className="inline-code">2025-06-18</code> 规范的 stdio MCP（{' '}
                  <code className="inline-code">checkpoint_mcp.py</code>）。
                </>
              ) : (
                <>
                  Inference exposes{' '}
                  <code className="inline-code">POST /v1/messages</code>,{' '}
                  <code className="inline-code">POST /v1/chat/completions</code>,{' '}
                  <code className="inline-code">GET /health</code>, and{' '}
                  <code className="inline-code">GET /engine/stats</code>. FinOps provides{' '}
                  <code className="inline-code">GET /v1/summary</code>,{' '}
                  <code className="inline-code">GET /v1/tasks</code>, and{' '}
                  <code className="inline-code">finops.focus_export</code>, while session memory
                  exposes a <code className="inline-code">2025-06-18</code> stdio MCP adapter (
                  <code className="inline-code">checkpoint_mcp.py</code>).
                </>
              )}
            </p>

            <Callout variant="info">
              {isZh
                ? '安全默认策略：checkpoint_mcp.py 默认只开放只读 checkpoint_resume 工具（写入需显式设置 SESSION_CHECKPOINT_ALLOW_SAVE=1），并内置对 Claude Code 2.1.326 server/discover 帧的 -32601 兼容降级；月度准入与月结均附带 SHA-256 签名凭证（aidc-monthly-receipt/v1、aidc-statement-close/v1）。'
                : 'Fail-safe defaults: checkpoint_mcp.py exposes read-only checkpoint_resume by default (checkpoint_save requires SESSION_CHECKPOINT_ALLOW_SAVE=1) and handles Claude Code 2.1.326 server/discover frames via -32601 fallback. Monthly admission and closes emit detached SHA-256 receipts.'}
            </Callout>
          </section>

          {/* Section 6: Redlines & Readiness */}
          <section id="redlines" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? '组织红线与维护信息' : 'Redlines and project status'}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {isZh
                ? 'superaidc 组织由 Zhu Lei（kabishou11 · woicyou@gmail.com）维护。所有旁路实验遵循“主路径零侵入”原则：只有通过独立门控、离线回归与签名核验的模块，才进入主干准入评审。'
                : 'Maintained under github.com/superaidc by Zhu Lei (kabishou11 · woicyou@gmail.com). Every bypass experiment obeys strict main-path isolation and promotes only after deterministic regression, gate checks, and signed receipts.'}
            </p>
          </section>

          {/* Section 7: FAQ */}
          <section id="faq" className="mt-10 scroll-mt-32">
            <h2 className="mb-4 text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
              {isZh ? '常见问题' : 'FAQ'}
            </h2>
            <FaqSection
              faqs={MAIN_FAQS}
              lang={lang}
              onNavigatePage={onNavigatePage}
              onAskQuestion={onAskQuestion}
            />
          </section>
        </>
      )}

      {pageId === 'engine' && (
        <>
          <section id="layers" className="mt-8 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'L1–L6 单管道六阶段路由解析' : 'L1–L6 Single-Pipeline Routing Stages'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? 'aidc-lab 的六层并非六个微服务，而是 engine/app/pipeline.py 内按序执行的六阶段决策流，单次请求调度开销 p95 为 40.67 ms（基线 41.62 ms）。'
                : 'Implemented as an in-process six-stage pipeline inside engine/app/pipeline.py (40.67 ms pooled dispatch p95 vs 41.62 ms baseline), avoiding inter-service RPC hops.'}
            </p>
            <CornerTable
              headers={
                isZh
                  ? ['阶段', '文件 / 配置', '规则、阈值与边界条件']
                  : ['Stage', 'Module / Env', 'Rules, Thresholds & Edge Cases']
              }
              rows={[
                [
                  'L1 Features',
                  <code className="inline-code">features.py</code>,
                  isZh
                    ? '统一抽取消息轮次、工具调用特征、代码比率与 Plan 信号；CLAUDE_CODE_GATEWAY_HINT_HEADERS=1 时读取 request_class 提示头。'
                    : 'Extracts message count, tool count, code ratio, Plan signals, and optional request_class hint headers.',
                ],
                [
                  'L2 Classifier',
                  <code className="inline-code">classifier.py</code>,
                  isZh
                    ? '输入分 (0–25) + 历史分 (0–12) + 工具/Plan 权重：<20 cheap、20–84 smart、>=85 hardest；Plan mode is active/ExitPlanMode 强制锁定 hardest；P7+ 层内推理强度 boundary: cheap upper 16, smart lower 28。'
                    : 'Input (0–25) + history (0–12) + tools/plan: <20 cheap, 20–84 smart, >=85 hardest; Plan mode locks hardest; within-tier reasoning boundaries cheap<=16, smart>=28.',
                ],
                [
                  'L3 Cache',
                  <code className="inline-code">pipeline.py</code>,
                  isZh
                    ? '前缀 cold/warm 状态登记与 cache_control 断点计数，透传上游缓存读写统计。'
                    : 'Cold/warm prefix registration and cache_control breakpoint counting.',
                ],
                [
                  'L4 Dual-Lane',
                  <code className="inline-code">lane_store.py</code>,
                  isZh
                    ? 'cheap 走 Fast 直通；smart/hardest 走 Slow 信号量（SLOW_LANE_MAX_CONCURRENCY=2，WAIT=20000ms），超时降级 1 档，支持 memory/redis + 会话粘性 LRU。'
                    : 'Fast direct vs Slow semaphore=2 / 20s wait with 1-step degradation; memory (default) or redis + sticky session LRU.',
                ],
                [
                  'L5 Context Evidence',
                  <code className="inline-code">retrieval.py</code>,
                  isZh
                    ? '结构量化与缓存保留；P5+ 支持 OpenAI 尾轮检索注入（ENGINE_L5_END_TURN_RETRIEVAL_INJECT=0 默认关闭，noop/fixture/rg），Claude Code 走显式 MCP。'
                    : 'Structural quantification + cache preservation; optional P5+ end-turn rg retrieval injection for OpenAI chat (off by default).',
                ],
                [
                  'L6 Return Gate',
                  <code className="inline-code">pipeline.py</code>,
                  isZh
                    ? '捕获 upstream_429 / upstream_5xx（流式首字节前与非流式均重试）、empty_output / parse_error（非流式重试）、truncated（仅打标），401/403 排除；按 fast→work→plan 自动升级。'
                    : 'Retries 429/5xx (stream pre-first-byte & non-stream) and empty_output/parse_error (non-stream); flags truncated; skips 401/403; escalates fast→work→plan.',
                ],
              ]}
            />
          </section>

          <section id="aliases" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? '双协议入口与模型别名映射' : 'Dual-Protocol Ingress & Model Aliases'}
            </h2>
            <CornerTable
              headers={isZh ? ['语义别名', '层级', '后端模型映射 (10-litellm-config.yaml)'] : ['Alias', 'Tier', 'Upstream Mapping']}
              rows={[
                [<code className="inline-code">aidc-auto</code>, 'dynamic', isZh ? '默认语义别名，由 L2 动态决定档位' : 'Default semantic alias resolved by L2'],
                [<code className="inline-code">aidc-plan</code>, 'hardest', <code className="inline-code">xai/grok-4.7 (subscription)</code>],
                [<code className="inline-code">aidc-work</code>, 'smart', <code className="inline-code">minimax/MiniMax-M3.1-Flash-Preview (cn payg)</code>],
                [<code className="inline-code">aidc-fast</code>, 'cheap', <code className="inline-code">openrouter/minimax/minimax-m3.1-flash:free (low reasoning)</code>],
              ]}
            />
          </section>

          <section id="benchmarks" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'P4–P11 实测基准' : 'P4–P11 Verified Benchmarks'}
            </h2>
            <Callout variant="info">
              {isZh
                ? 'P4 固定 openrouter/minimax/minimax-m3.1-flash:free（1.2–1.7s 中文与工具稳定性，解决 openrouter/free 漂移至推理模型导致的空输出）；P11 真实 click #3818 在 60-turn 上限下 8/8 全通，其中 plan 消耗 76 轮 ¥12.32（=19.6× work 成本），全部 1,982 项回归测试通过。'
                : 'P4 pinned minimax-m3.1-flash:free (1.2–1.7s Chinese/tool stability); P11 click #3818 passed 8/8 at 60-turn cap where plan used 76 turns costing ¥12.32 (19.6× work) with 1,982 regression tests passing.'}
            </Callout>
          </section>

          <section id="v5-scale" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'V5 证据链与千席 k3d-seat 预演' : 'V5 Evidence & 1,000-Seat Pre-Prod'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? 'V5 离线代码证据包（aidc-context-v5.zip：EvidencePack v1 / VersionedDocs v1 / ChangeContext v1 + stdio MCP）在 Claude Code 2.1.267、Pi 1.5.2、OpenCode 2.3.0 上通过 44 项检查（Flask 49943b5a 27 次冒烟），冻结任务隔离通过 8/8。千席 k3d-seat 部署 1,000 模拟授权与双副本，20 req/s 突增引发 LiteLLM VM OOM，月度准入参考实现 app.monthly_admission 已在 PostgreSQL 16.15 验证崩溃恢复（重放 409、并发争用 429）。'
                : 'aidc-context-v5.zip passed 44 checks across Claude Code 2.1.267, Pi 1.5.2, and OpenCode 2.3.0 (27 smoke runs on Flask 49943b5a), with 8/8 task-isolation checks passing. k3d-seat configured 1,000 grants across 2 AIDC + 2 LiteLLM replicas; PostgreSQL 16.15 crash recovery verified app.monthly_admission (409 replay, 429 contention).'}
            </p>
          </section>
        </>
      )}

      {pageId === 'finops' && (
        <>
          <section id="cost-bases" className="mt-8 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? '四类 Fail-Closed 成本口径' : 'Four Fail-Closed Cost Bases'}
            </h2>
            <CornerTable
              headers={isZh ? ['成本口径', '数据来源', 'Fail-Closed 约束'] : ['Cost Basis', 'Source', 'Fail-Closed Rule']}
              rows={[
                [<code className="inline-code">list_cost</code>, isZh ? '服务端 Decimal × 锁定价目表' : 'Server Decimal × locked catalog', isZh ? '按 catalog.json SHA-256 与生效日期锁定' : 'Pinned by catalog.json SHA-256 & UTC date'],
                [<code className="inline-code">gateway_cost</code>, 'LiteLLM SpendLog', isZh ? '始终为 USD，通过 (startTime, request_id) 轮询对齐' : 'Always USD, polled with 300s overlap checkpoints'],
                [<code className="inline-code">billed_cost</code>, isZh ? '采购发票行项目 (CNY/USD)' : 'Invoice line items (CNY/USD)', isZh ? '严禁经 POST /v1/events 直接注入账单金额' : 'Direct injection via POST /v1/events rejected'],
                [<code className="inline-code">reserved_cost</code>, isZh ? '可选预算预留估算' : 'Optional budget reservation', isZh ? '已知口径必带 currency+source，未知必带 reason' : 'Known carries currency+source; unknown requires reason'],
              ]}
            />
          </section>

          <section id="schema" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'PostgreSQL 16 月分区与跨源关联（001–015）' : 'PostgreSQL 16 Monthly Partitions (001–015)'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? 'usage_events 按 UTC 月度分区（主键 (event_id, ts)），通过 usage_event_keys 执行确定性 uuid5 全局去重（同计量写入 duplicates，字段冲突记录 conflicts 并保留首条）。orgs → teams → principals 通过 key_fingerprint + external_id 与时段凭证表（finops.credentials）归属，缺失归属落入 unattributed 桶（NULL 外键）。'
                : 'usage_events partitions monthly in UTC with deterministic uuid5 global deduplication via usage_event_keys. Dimensions (orgs → teams → principals) resolve via key_fingerprint + external_id and temporal credentials, sending unmatched events to an unattributed bucket.'}
            </p>
          </section>

          <section id="focus" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? '月结锁账与 FOCUS 1.4 导出' : 'Monthly Statement Close & FOCUS 1.4'}
            </h2>
            <Callout variant="warning">
              {isZh
                ? 'finops.focus_export 按 month × org × deployment × channel × currency 聚合导出 FOCUS 1.4 列映射草案，AI Token 明细放在 x_ 前缀的扩展列。若存在同组混币种、待关联调用或未核销跨期贷项凭证，将直接以 exit code 2 拒绝导出。草案尚未正式出件。'
                : 'python -m finops.focus_export emits a draft FOCUS 1.4 column-mapping CSV with AI token detail in x_ extension columns, exiting with code 2 on mixed currencies, pending call correlations, or unclosed invoice credits. The draft has not been formally released.'}
            </Callout>
          </section>
        </>
      )}

      {pageId === 'rsi' && (
        <>
          <section id="five-layers" className="mt-8 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? '五层解耦外环架构' : '5-Layer Decoupled Outer Loop'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? '借鉴 OpenHands、Mem0、DSPy、Reflexion 与 Voyager 思路（明确弃用 Graphiti、cmem.ai、LiteLLM hooks 与 Hermes 修改）：Brain (scripts/loop_once.py, md5 85c298146411229238b5e90a1e60ac17) → Hands (MCP/quality-report) → Feet (aidc-engine :4000 只读) → Memory (Mem0 OSS filters.user_id) → Gateway (LiteLLM :4100)。'
                : 'Brain (scripts/loop_once.py, frozen md5 85c298146411229238b5e90a1e60ac17) → Hands (MCP/quality probes) → Feet (:4000 read-only) → Memory (Mem0 OSS filters.user_id) → Gateway (:4100 only). Drops Graphiti, cmem.ai, LiteLLM hooks, and Hermes edits.'}
            </p>
          </section>

          <section id="gates" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'G0–G6 七道强制门禁' : 'G0–G6 Fail-Closed Gates'}
            </h2>
            <CornerTable
              headers={isZh ? ['门禁', '校验内容'] : ['Gate', 'Verification Rule']}
              rows={[
                ['G0', isZh ? '工作目录位于 ~/opencode/work/aidc-rsi-poc/ 且 aidc-lab git status 为 clean' : 'CWD in aidc-rsi-poc & aidc-lab git status clean'],
                ['G1', 'GET http://127.0.0.1:4100/health/readiness < 5s == 200'],
                ['G2', isZh ? 'aidc-lab/engine、deploy/k3d 与 LiteLLM 配置零 diff' : 'Zero diffs in engine, k3d, or LiteLLM config'],
                ['G3', isZh ? 'Mem0 调用强制携带 filters.user_id（A 写 B 查为空隔离测试通过）' : 'Mem0 calls enforce filters.user_id cross-user isolation'],
                ['G4', isZh ? '5 个关键环境变量不含 cmem.ai 或 cmem-pro' : '5 env vars exclude cmem.ai / cmem-pro'],
                ['G5', isZh ? 'score.json (aidc-score/v1) 完整且 gate == "pass"' : 'Complete aidc-score/v1 & gate == "pass"'],
                ['G6', isZh ? '同 run_id 幂等防重入写回 policy/policy.md（保留 policy.prev.md）' : 'run_id idempotency before atomic policy.md writeback'],
              ]}
            />
          </section>

          <section id="paired-eval" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? '配对评估与准入现状' : 'Paired Evaluation & Readiness'}
            </h2>
            <Callout variant="warning">
              {isZh
                ? '已固化 24 组公开任务配对（fixtures/public-task-pairs-v1.json），90 项测试通过（81 项断网 CI + 9 项约束检查）。11 月 26 日修复空输出/截断记分漏洞后，415 条归档样本得分重算为 0.245783（cost_cny=27.87674）。2026-11-05 的小范围内部试用结论为 CONDITIONAL GO；live-mem0 未授权禁用、阈值待校准（calibrated: false）、propose()/配额/rsi- 限流待补齐，对千人用户 NO-GO。'
                : '24 frozen task pairs & 90 passing tests (81 offline CI + 9 constraint checks). Scorer fix (Nov 26) recalibrated 415 records to 0.245783. CONDITIONAL GO for a small internal trial on 2026-11-05; NO-GO for thousands of users until calibration, propose(), quotas, and rsi- rate limits complete.'}
            </Callout>
          </section>
        </>
      )}

      {pageId === 'memory' && (
        <>
          <section id="dual-track" className="mt-8 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'claude-mem + Mem0 双轨旁路' : 'Dual-Track Session & User Memory'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? 'Track A 通过 claude-mem 15.9.0（:37701，本地 SQLite + Chroma）经 LiteLLM :4100（aidc-work-low）压缩会话观测；Track B 采用全本地 Mem0 OSS（user_id 隔离 + fastembed BAAI/bge-small-en-v1.5 + 磁盘 Qdrant），以 append block 方式写入 data/session-bypass/<user_id>.append.md，不触碰系统提示词与原生 MEMORY.md。'
                : 'Track A runs claude-mem 15.9.0 (:37701, SQLite + Chroma) compressing via :4100 (aidc-work-low); Track B runs local Mem0 OSS (BAAI/bge-small-en-v1.5 + Qdrant) writing fenced append blocks without touching system prompts or native MEMORY.md.'}
            </p>
          </section>

          <section id="checkpoints" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'V5 Git 校验显式检查点（SessionCheckpoint v1）' : 'V5 Git-Verified SessionCheckpoint v1'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? 'scripts/session_checkpoint.py 将 goal、todo[]、带引用 facts[] 与 references[] 写入本地 SQLite（0700/0600 权限），按 (Unix UID, owner, session) 隔离并采用 CAS generation 乐观锁。执行 resume --repo-map 时逐一复核 Git commit、blob OID、文件 SHA-256 与代码切片 SHA-256：发现漂移立即剥离陈旧事实正文标记 needs_review 并返回退出码 2；越权或未知会话返回退出码 1（CHECKPOINT_NOT_FOUND）。'
                : 'Stores goal, todo[], referenced facts[], and references[] in local SQLite (0700/0600) with CAS generation locking. On resume --repo-map, verifies Git commit, blob OID, file SHA-256, and slice SHA-256—stripping stale facts (exit 2) or denying cross-owner reads (exit 1).'}
            </p>
          </section>

          <section id="mcp" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'Stdio MCP 适配器与六轮跨端交接实测' : 'Stdio MCP Adapter & Cross-Client Handoff'}
            </h2>
            <Callout variant="info">
              {isZh
                ? 'scripts/checkpoint_mcp.py 基于标准库实现换行分隔 JSON-RPC MCP（协议 2025-06-18），默认只读（仅暴露 checkpoint_resume），启动即绑定 owner/session/repo-map/绝对路径根目录。已实测通过 Claude Code 2.1.267 ↔ Pi 1.6.0 六轮双向任务交接，在 Python 3.11.16 与 3.12.14 通过 60 项离线检查 + 43 项单元测试，并在 Claude Code 2.1.326 通过真实 claude mcp list 验收。'
                : 'checkpoint_mcp.py implements stdlib newline-delimited JSON-RPC MCP (2025-06-18), read-only by default. Verified via 6-round bidirectional handoffs between Claude Code 2.1.267 and Pi 1.6.0, 60 offline checks + 43 unittests, and real claude mcp list on Claude Code 2.1.326.'}
            </Callout>
          </section>
        </>
      )}

      {pageId === 'api' && (
        <>
          <section id="hard-redlines" className="mt-8 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? '四大 HARD 组织级架构红线' : '4 HARD Organization-Wide Redlines'}
            </h2>
            <CornerTable
              headers={isZh ? ['组件 / 端口', '唯一职责', '严格禁止 (HARD)'] : ['Component / Port', 'Allowed Role', 'Forbidden (HARD)']}
              rows={[
                [<code className="inline-code">aidc-engine (:4000)</code>, isZh ? '上层六层路由 / Lane / 证据归档' : '6-layer routing / Lane / archive', isZh ? '严禁将路由或 Lane 逻辑下沉到 LiteLLM' : 'Pushing routing logic into LiteLLM'],
                [<code className="inline-code">LiteLLM (:4100)</code>, isZh ? '纯模型网关（转发、Virtual Keys、上游映射）' : 'Pure gateway forwarding & virtual keys', isZh ? '严禁承载 AIDC 路由、Lane、RSI 或 Brain' : 'Hosting AIDC routing, Lane, RSI, or Brain'],
                [<code className="inline-code">Brain / RSI Outer Loop</code>, isZh ? '独立旁路进程，只读消费质量报告并仅调 :4100' : 'Standalone bypass reading reports & calling :4100', isZh ? '严禁进入 aidc-engine 主路径或修改 LiteLLM 路由表' : 'Entering aidc-engine main path or mutating LiteLLM'],
                [<code className="inline-code">Hermes memory</code>, isZh ? '本地 Hermes 磁盘持久化（仅限只读观察）' : 'Local Hermes disk state (read-only observation)', isZh ? '严禁任何组织仓库运维脚本编辑或清理' : 'Editing or clearing via any repo ops script'],
              ]}
            />
          </section>

          <section id="endpoints" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'HTTP / CLI / MCP 接口速查' : 'HTTP / CLI / MCP Contract Index'}
            </h2>
            <CornerTable
              headers={isZh ? ['所属仓库', '接口 / 命令', '用途'] : ['Repository', 'Endpoint / Command', 'Purpose']}
              rows={[
                ['aidc-lab', <code className="inline-code">POST /v1/messages · /v1/messages/count_tokens</code>, isZh ? 'Anthropic 双协议推理与 token 计数入口' : 'Anthropic ingress & token count'],
                ['aidc-lab', <code className="inline-code">POST /v1/chat/completions</code>, isZh ? 'OpenAI Chat Completions 兼容入口' : 'OpenAI-compatible ingress'],
                ['aidc-lab', <code className="inline-code">GET /health · /engine/stats</code>, isZh ? 'k8s 探针（含 archive_gap）与车道/升级分布统计' : 'k8s health probe & decision/lane stats'],
                ['aidc-finops', <code className="inline-code">POST /v1/events · GET /v1/summary · /v1/tasks</code>, isZh ? '带分权 Token 校验的事件入账、分组汇总与任务视图' : 'Token-authenticated ingest, org summary & task view'],
                ['aidc-finops', <code className="inline-code">python -m finops.focus_export</code>, isZh ? '月结验证与 FOCUS 1.4 CSV 导出' : 'Monthly close & FOCUS 1.4 CSV export'],
                ['session-memory-poc', <code className="inline-code">python3 scripts/checkpoint_mcp.py</code>, isZh ? 'stdio MCP 检查点服务（默认只读 checkpoint_resume）' : 'Stdio MCP server (read-only checkpoint_resume)'],
                ['aidc-rsi-poc', <code className="inline-code">python3 scripts/loop_once.py [--allow-write]</code>, isZh ? 'G0–G6 门控外环策略迭代与原子写回' : 'G0–G6 gated outer-loop iteration'],
              ]}
            />
          </section>

          <section id="repos" className="mt-10 scroll-mt-32">
            <h2 className="text-[22px] font-semibold text-[var(--text-primary)]">
              {isZh ? 'superaidc 仓库与相关生态映射' : 'superaidc Repository & Ecosystem Map'}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {isZh
                ? '公开治理仓库 superaidc/.github（含 ORG.md、REPO-MAP.md、profile/README.md）统一管理上述 4 个核心工程仓库；外部个人关联仓库（kabishou11/hermes-overlay 及 litellm/opencode fork）明确不迁入 superaidc。'
                : 'superaidc/.github governs the 4 active repositories above. External personal forks (kabishou11/hermes-overlay, litellm, opencode) explicitly remain outside the superaidc organization.'}
            </p>
          </section>
        </>
      )}

      {/* Bottom Feedback & Last Updated matching Langfuse final_step_24.png */}
      <div className="mt-12 border-t border-[var(--line-structure)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[13.5px] font-medium text-[var(--text-primary)]">
              {isZh ? '本页内容对你有帮助吗？' : 'Was this page helpful?'}
            </span>
            <button
              type="button"
              onClick={() => setHelpfulVote('good')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                helpfulVote === 'good'
                  ? 'border-emerald-600 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-[var(--line-structure)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:bg-[var(--surface-chrome)]'
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              <span>{isZh ? '有帮助' : 'Good'}</span>
            </button>
            <button
              type="button"
              onClick={() => setHelpfulVote('bad')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                helpfulVote === 'bad'
                  ? 'border-rose-600 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'border-[var(--line-structure)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:bg-[var(--surface-chrome)]'
              }`}
            >
              <ThumbsDown className="h-3.5 w-3.5" />
              <span>{isZh ? '待改进' : 'Bad'}</span>
            </button>
            {helpfulVote && (
              <span className="text-xs text-[var(--text-muted)]">
                {isZh ? '感谢你的反馈！' : 'Thanks for your feedback!'}
              </span>
            )}
          </div>

          <a
            href="https://github.com/superaidc"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-[var(--line-structure)] bg-[var(--surface-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-chrome)] hover:text-[var(--text-primary)]"
          >
            <LifeBuoy className="h-3.5 w-3.5" />
            <span>{isZh ? 'GitHub 组织支持' : 'Support'}</span>
          </a>
        </div>

        <p className="mt-5 text-[12.5px] text-[var(--text-muted)]">
          {isZh ? '最后更新于 2026/11/27' : 'Last updated on 2026/11/27'}
        </p>

        {/* Previous / Next Cards matching Langfuse pagination */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigatePage(prevPage)}
            className="flex cursor-pointer items-center gap-3 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] px-4 py-3 text-left transition-colors hover:bg-[var(--surface-chrome)]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            <div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
                {isZh ? '上一节' : 'Previous'}
              </div>
              <div className="text-sm font-medium text-[var(--text-primary)]">
                {PAGE_META[prevPage].title[lang]}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePage(nextPage)}
            className="flex cursor-pointer items-center justify-end gap-3 rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)] px-4 py-3 text-right transition-colors hover:bg-[var(--surface-chrome)]"
          >
            <div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
                {isZh ? '下一节' : 'Next'}
              </div>
              <div className="text-sm font-medium text-[var(--text-primary)]">
                {PAGE_META[nextPage].title[lang]}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          </button>
        </div>
      </div>

      {/* 4-Column Corner-Bracket Footer matching step_18_shot_4.png */}
      <footer className="mt-14">
        <CornerBox className="bg-[var(--surface-card)]/65">
          <div className="flex items-center gap-4 border-b border-[var(--line-structure)] px-6 py-4 text-[var(--text-muted)]">
            <a
              href="https://github.com/superaidc"
              target="_blank"
              rel="noreferrer"
              aria-label="superaidc GitHub"
              className="hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <span className="font-mono text-xs">
              github.com/superaidc · woicyou@gmail.com
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 px-6 py-7 text-[13px] sm:grid-cols-4">
            <div>
              <h5 className="mb-2.5 text-xs font-semibold text-[var(--text-muted)]">
                {isZh ? '核心产品' : 'Core Systems'}
              </h5>
              <ul className="space-y-2 text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('engine')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    aidc-lab (:4000)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('finops')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    aidc-finops (:8090)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('rsi')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    aidc-rsi-poc
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('memory')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    session-memory-poc
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="mb-2.5 text-xs font-semibold text-[var(--text-muted)]">
                {isZh ? '工程规范' : 'Architecture'}
              </h5>
              <ul className="space-y-2 text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('overview', 'how-it-works')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    {isZh ? 'L1–L6 路由流水线' : 'L1–L6 Pipeline'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('api', 'hard-redlines')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    {isZh ? 'HARD 红线边界' : 'HARD Redlines'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('api', 'endpoints')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    {isZh ? 'HTTP / MCP / CLI' : 'HTTP / MCP / CLI'}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="mb-2.5 text-xs font-semibold text-[var(--text-muted)]">
                {isZh ? '验证基线' : 'Verification'}
              </h5>
              <ul className="space-y-2 text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('engine', 'benchmarks')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    {isZh ? 'P4–P11 成本与质量' : 'P4–P11 Benchmarks'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('engine', 'v5-scale')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    {isZh ? 'V5 与 k3d-seat' : 'V5 & k3d-seat'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('finops', 'focus')}
                    className="cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    FOCUS 1.4（列映射草案）
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="mb-2.5 text-xs font-semibold text-[var(--text-muted)]">
                {isZh ? '组织信息' : 'Organization'}
              </h5>
              <ul className="space-y-2 text-[var(--text-secondary)]">
                <li>
                  <a
                    href="https://github.com/superaidc"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text-primary)]"
                  >
                    superaidc
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/kabishou11"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text-primary)]"
                  >
                    kabishou11 (Zhu Lei)
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/superaidc/.github"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text-primary)]"
                  >
                    ORG.md & REPO-MAP.md
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-structure)] px-6 py-3.5 font-mono text-[11.5px] text-[var(--text-muted)]">
            <span>© 2026 SuperAIDC Lab (github.com/superaidc)</span>
            <span>
              {isZh
                ? '参考 Langfuse Docs Topics 风格构建 · 中英双语'
                : 'Styled after Langfuse Docs Topics · Bilingual EN/ZH'}
            </span>
          </div>
        </CornerBox>
      </footer>
    </article>
  );
};
