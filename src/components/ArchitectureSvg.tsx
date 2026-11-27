import React from 'react';
import type { Lang } from '../types';

interface ArchitectureSvgProps {
  lang: Lang;
}

/**
 * Vector architecture diagram styled after Langfuse Topics' clean box-and-arrow
 * flow with drop shadows, dashed outer-loop container, and highlighter-yellow accents.
 */
export const ArchitectureSvg: React.FC<ArchitectureSvgProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <figure className="my-6 overflow-x-auto">
      <div className="min-w-[660px] rounded-md border border-[var(--line-structure)] bg-[var(--surface-card)]/70 p-3 sm:p-4">
        <svg
          viewBox="0 0 800 486"
          className="h-auto w-full select-none"
          role="img"
          aria-label={
            isZh
              ? 'SuperAIDC 六层路由主路径与解耦旁路架构图'
              : 'SuperAIDC Six-Layer Routing Main Path & Decoupled Bypass Architecture Diagram'
          }
        >
          <defs>
            <marker
              id="aidc-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 1 2 L 8.5 5 L 1 8 z" fill="var(--text-muted)" />
            </marker>
            <filter id="aidc-card-shadow" x="-6%" y="-6%" width="114%" height="118%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="3"
                floodColor="#000000"
                floodOpacity="0.06"
              />
            </filter>
          </defs>

          {/* Section label: Synchronous Path */}
          <text
            x="24"
            y="30"
            fill="var(--text-primary)"
            fontSize="13.5"
            fontWeight="600"
          >
            {isZh
              ? '同步请求主路径（aidc-engine :4000 → LiteLLM :4100）'
              : 'Synchronous Ingress & Six-Layer Path (:4000 → :4100)'}
          </text>
          <text
            x="776"
            y="30"
            textAnchor="end"
            fill="var(--text-muted)"
            fontSize="11.5"
            className="font-mono"
          >
            POST /v1/messages · /v1/chat/completions
          </text>

          {/* Card 1: Client Ingress */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="24"
              y="48"
              width="148"
              height="108"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <text x="38" y="74" fill="var(--text-primary)" fontSize="13" fontWeight="600">
            {isZh ? '双协议客户端接入' : 'Dual-Protocol Ingress'}
          </text>
          <text x="38" y="96" fill="var(--text-secondary)" fontSize="11.5">
            Claude Code / Pi
          </text>
          <text x="38" y="113" fill="var(--text-secondary)" fontSize="11.5">
            OpenCode / SDK
          </text>
          <text
            x="38"
            y="138"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            alias: aidc-auto
          </text>

          {/* Arrow 1 -> 2 */}
          <line
            x1="172"
            y1="102"
            x2="206"
            y2="102"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            markerEnd="url(#aidc-arrow)"
          />
          <text x="189" y="93" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
            L1
          </text>

          {/* Card 2: L1-L3 Classify & Cache (Yellow highlight!) */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="210"
              y="48"
              width="176"
              height="108"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <rect
            x="221"
            y="59"
            width={isZh ? 148 : 154}
            height="22"
            rx="2"
            fill="var(--highlight-yellow)"
          />
          <text
            x="226"
            y="74"
            fill="var(--highlight-yellow-text)"
            fontSize="12.5"
            fontWeight="600"
          >
            {isZh ? 'L1–L3 特征·分类·缓存' : 'L1–L3 Classify & Cache'}
          </text>
          <text x="224" y="97" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'rules_v1 无状态评分 (0–100)'
              : 'Stateless scorer (0–100)'}
          </text>
          <text x="224" y="115" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? '<20 fast · 20–84 work · ≥85 plan'
              : '<20 fast · 20–84 work · ≥85 plan'}
          </text>
          <text
            x="224"
            y="138"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            cold/warm + cache_control
          </text>

          {/* Arrow 2 -> 3 */}
          <line
            x1="386"
            y1="102"
            x2="420"
            y2="102"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            markerEnd="url(#aidc-arrow)"
          />

          {/* Card 3: L4-L5 Dual Lane & Context Evidence */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="424"
              y="48"
              width="172"
              height="108"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <text x="438" y="74" fill="var(--text-primary)" fontSize="13" fontWeight="600">
            {isZh ? 'L4–L5 双车道与证据' : 'L4–L5 Lane & Evidence'}
          </text>
          <text x="438" y="96" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'Fast 直通 · Slow 信号量=2'
              : 'Fast pass · Slow sem=2'}
          </text>
          <text x="438" y="114" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? '保留 30k+ 提示词前缀缓存'
              : 'Preserve 30k+ prompt caches'}
          </text>
          <text
            x="438"
            y="138"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            Redis / Memory · 89.3% cache
          </text>

          {/* Arrow 3 -> 4 */}
          <line
            x1="596"
            y1="102"
            x2="628"
            y2="102"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            markerEnd="url(#aidc-arrow)"
          />

          {/* Card 4: LiteLLM Gateway & L6 Escalation */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="632"
              y="48"
              width="144"
              height="108"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <text x="644" y="74" fill="var(--text-primary)" fontSize="13" fontWeight="600">
            {isZh ? 'LiteLLM + L6 回程' : 'LiteLLM + L6 Gate'}
          </text>
          <text x="644" y="96" fill="var(--text-secondary)" fontSize="11.5">
            {isZh ? '仅做 :4100 模型转发' : 'Pure :4100 gateway only'}
          </text>
          <text x="644" y="114" fill="var(--text-secondary)" fontSize="11.5">
            {isZh ? '429/5xx/空输出自动升级' : 'fast → work → plan retry'}
          </text>
          <text
            x="644"
            y="138"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            archive p4-1 JSONL
          </text>

          {/* Connector down to Bypass Container */}
          <path
            d="M 704 156 L 704 184 L 400 184 L 400 218"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            markerEnd="url(#aidc-arrow)"
          />
          <rect
            x="412"
            y="168"
            width={isZh ? 216 : 244}
            height="19"
            rx="3"
            fill="var(--surface-card)"
          />
          <text x="418" y="181" fill="var(--text-muted)" fontSize="11" className="font-mono">
            {isZh
              ? '只读旁路消费：Archive JSONL & SpendLog'
              : 'Read-only bypass: Archive JSONL & SpendLog'}
          </text>

          {/* Dashed Container: Decoupled Bypass Systems */}
          <rect
            x="24"
            y="222"
            width="752"
            height="244"
            rx="6"
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <text x="40" y="248" fill="var(--text-primary)" fontSize="13.5" fontWeight="600">
            {isZh
              ? '解耦旁路生态（严格不进入 aidc-engine 主链路与 LiteLLM 路由表）'
              : 'Decoupled Bypass Ecosystem (Isolated from Main Path & LiteLLM)'}
          </text>
          <text
            x="760"
            y="248"
            textAnchor="end"
            fill="var(--text-muted)"
            fontSize="11.5"
          >
            {isZh ? 'HARD 架构红线隔离' : 'HARD Architectural Redlines'}
          </text>

          {/* Bypass Card 1: aidc-finops */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="44"
              y="268"
              width="216"
              height="122"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <text x="58" y="294" fill="var(--text-primary)" fontSize="13" fontWeight="600">
            aidc-finops (:8090)
          </text>
          <text x="58" y="316" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'PG 16 UTC 月分区只读账本'
              : 'PG 16 monthly partitioned ledger'}
          </text>
          <text x="58" y="334" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? '4 类 fail-closed 成本口径'
              : '4 fail-closed cost bases (CNY/USD)'}
          </text>
          <text x="58" y="352" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? '月结锁账与 FOCUS 1.4 导出'
              : 'Monthly close & FOCUS 1.4 CSV'}
          </text>
          <text
            x="58"
            y="375"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            uuid5 dedup · mig 001–015
          </text>

          {/* Bypass Card 2: session-memory-poc */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="292"
              y="268"
              width="216"
              height="122"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <text x="306" y="294" fill="var(--text-primary)" fontSize="13" fontWeight="600">
            session-memory-poc
          </text>
          <text x="306" y="316" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? '双轨：claude-mem (:37701) + Mem0'
              : 'Dual-track: claude-mem + Mem0'}
          </text>
          <text x="306" y="334" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'V5 跨端 SessionCheckpoint v1'
              : 'V5 Git-verified SessionCheckpoint'}
          </text>
          <text x="306" y="352" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'Claude Code ↔ Pi 六轮双向交接'
              : 'Claude Code ↔ Pi 6-round handoff'}
          </text>
          <text
            x="306"
            y="375"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            stdio MCP 2025-06-18 (ro)
          </text>

          {/* Bypass Card 3: aidc-rsi-poc (Yellow highlight!) */}
          <g filter="url(#aidc-card-shadow)">
            <rect
              x="540"
              y="268"
              width="216"
              height="122"
              rx="4"
              fill="var(--surface-card)"
              stroke="var(--line-structure)"
            />
          </g>
          <rect
            x="552"
            y="278"
            width={isZh ? 168 : 166}
            height="22"
            rx="2"
            fill="var(--highlight-yellow)"
          />
          <text
            x="556"
            y="293"
            fill="var(--highlight-yellow-text)"
            fontSize="12.5"
            fontWeight="600"
          >
            {isZh ? 'aidc-rsi-poc (G0–G6 外环)' : 'aidc-rsi-poc (G0–G6 Loop)'}
          </text>
          <text x="554" y="316" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'Brain → Hands → Feet → Memory'
              : 'Brain → Hands → Feet → Memory'}
          </text>
          <text x="554" y="334" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? 'G0–G6 全通过 + --allow-write 落盘'
              : 'Fail-closed G0–G6 + atomic write'}
          </text>
          <text x="554" y="352" fill="var(--text-secondary)" fontSize="11.5">
            {isZh
              ? '24 组固化任务配对基准测试'
              : '24 frozen paired evaluation tasks'}
          </text>
          <text
            x="554"
            y="375"
            fill="var(--text-muted)"
            fontSize="10.5"
            className="font-mono"
          >
            status: CONDITIONAL GO (dogfood)
          </text>

          {/* Arrows inside bypass container */}
          <line
            x1="260"
            y1="329"
            x2="288"
            y2="329"
            stroke="var(--text-muted)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <line
            x1="508"
            y1="329"
            x2="536"
            y2="329"
            stroke="var(--text-muted)"
            strokeWidth="1.2"
            markerEnd="url(#aidc-arrow)"
          />

          {/* Bottom dashed boundary feedback line matching Langfuse's "Live maps repeat daily" */}
          <path
            d="M 648 390 L 648 432 L 152 432 L 152 396"
            fill="none"
            stroke="var(--text-muted)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            markerEnd="url(#aidc-arrow)"
          />
          <rect
            x="232"
            y="421"
            width="336"
            height="20"
            rx="3"
            fill="var(--surface-card)"
          />
          <text
            x="400"
            y="435"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="11"
          >
            {isZh
              ? '所有旁路模型调用仅走 LiteLLM :4100 · 严禁触碰 Hermes memory'
              : 'All bypass LLM calls route only via :4100 · Hermes memory read-only'}
          </text>
        </svg>
      </div>
    </figure>
  );
};
