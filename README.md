# SuperAIDC Docs

> SuperAIDC 六层路由引擎 & 解耦旁路平台 · 产品文档介绍站  
> Six-Layer Routing Engine & Decoupled Bypass Platform · Product Documentation Site

中英双语切换 · Bilingual (中文 / English)  
参考 [Langfuse Docs Topics](https://langfuse.com/docs/observability/features/topics) 界面风格构建

## 快速开始 / Quickstart

```bash
npm install
npm run dev      # Vite dev server with HMR
npm run build    # TypeScript check + production build → dist/index.html (single file)
npm run preview  # Preview the production build
```

## 验证 / Verification

需要 Node.js 22.6 或更高版本。

```bash
npm test         # Content and clipboard regression tests
npm run build    # TypeScript and production build
```

可选真实浏览器回归，需要本地预览运行在 `http://127.0.0.1:5173/`：

```bash
npm install --no-save playwright
npm run test:browser
```

## 技术栈 / Tech Stack

- **Framework**: React 19 + TypeScript 7
- **Styling**: Tailwind CSS 4 (Vite plugin)
- **Build**: Vite 8 + vite-plugin-singlefile (zero-dependency single HTML artifact)
- **Icons**: Lucide React

## 风格参照 / Design Reference

| Langfuse Topics Feature | SuperAIDC Implementation |
|---|---|
| 3-column docs layout (sidebar + article + TOC) | ✅ Responsive 3-column with mobile drawer |
| L-shaped 90° corner bracket frames | ✅ `CornerBox` component |
| 45° diagonal pinstripe hatch | ✅ `.bg-hatched` CSS |
| Yellow highlighter accents in SVG | ✅ Architecture diagram nodes |
| Interactive hero demo (Treemap / Trace) | ✅ Ecosystem Map + 4-scenario Trace inspector |
| Tabbed accordion spec viewer | ✅ L2 rules / Archive / G0–G6 / Checkpoint |
| Numbered step timeline (1-2-3) | ✅ `StepTimeline` with copy-able code blocks |
| Warning / Info callouts with corner brackets | ✅ HARD redlines, scale disclosures |
| FAQ accordion + "Ask another question" | ✅ 4 FAQs + inline question bar |
| `⌘K` search + Ask AI modal | ✅ Full-text search + AI Q&A |
| "Was this page helpful?" + Prev/Next cards | ✅ Feedback widget + pagination |
| 4-column corner-bracket footer | ✅ Systems / Architecture / Verification / Org |

## 键盘快捷键 / Keyboard Shortcuts

| Key | Action |
|---|---|
| `⌘K` | Open search |
| `L` | Toggle 中文 / English |
| `A` | Open AI assistant |
| `Q` | Jump to Quickstart |
| `G` | Open GitHub superaidc |
| `ESC` | Close modals |

## 内容来源 / Content Source

所有产品数据与工程指标均来自 [github.com/superaidc](https://github.com/superaidc) 组织下的仓库：

- **aidc-lab** (:4000) — 六层路由引擎验证实验室
- **aidc-finops** (:8090) — V5 只读成本账本与 FOCUS 1.4 列映射草案导出
- **aidc-rsi-poc** — G0–G6 门控外环 RSI PoC
- **session-memory-poc** — 双轨记忆与 V5 跨端检查点

## 变更日志 / Changelog

查看 [CHANGELOG.md](CHANGELOG.md) 获取版本历史。

## License

MIT
