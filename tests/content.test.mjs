import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANNOUNCEMENT,
  answerAiQuestion,
  MAIN_FAQS,
  PAGE_META,
  PAGE_ORDER,
  PAGE_TOC,
  SEARCH_ENTRIES,
  SIDEBAR_GROUPS,
  SPEC_TABS,
  TOP_TABS,
} from '../src/data/content.ts';

// Search keywords and spec tab code blocks are technical search/executable
// material, not visible product copy, so they are excluded from the inventory.
// SPEC_TABS filenames are likewise technical spec identifiers (they name the real
// source file shown above each code sample), not product navigation labels.
const visibleSearchEntries = SEARCH_ENTRIES.map(({ keywords, ...entry }) => entry);
const visibleSpecTabs = SPEC_TABS.map(({ code, filename, ...tab }) => tab);
const productFacingCopy = JSON.stringify({
  ANNOUNCEMENT,
  TOP_TABS,
  SIDEBAR_GROUPS,
  PAGE_TOC,
  PAGE_META,
  MAIN_FAQS,
  SEARCH_ENTRIES: visibleSearchEntries,
  SPEC_TABS: visibleSpecTabs,
});
const prohibitedDeploymentInventory =
  /\b(?:4000|4100|8090|37701)\b|\baidc-lab\b|\baidc-finops\b|\baidc-rsi-poc\b|\baidc-engine\b|\bsession-memory-poc\b|端口拓扑|port topology|\brepo map\b|仓库地图/i;

test('product-facing content omits deployment inventory and repository-map wording', () => {
  assert.doesNotMatch(productFacingCopy, prohibitedDeploymentInventory);
});

test('primary page metadata uses approved capability names', () => {
  assert.equal(PAGE_META.engine.title.en, 'Intelligent Routing');
  assert.equal(PAGE_META.finops.title.en, 'Cost Intelligence');
  assert.equal(PAGE_META.memory.title.en, 'Adaptive Memory');
  assert.equal(PAGE_META.rsi.title.en, 'Policy Lab');
});

test('API contents retain the repos ID with capability-oriented labels', () => {
  assert.deepEqual(PAGE_TOC.api.find(({ id }) => id === 'repos'), {
    id: 'repos',
    label: { zh: '能力职责', en: 'Capability Responsibilities' },
  });
});

test('every navigation anchor resolves to a TOC entry', () => {
  const targets = [
    ...SIDEBAR_GROUPS.flatMap((group) =>
      group.items.map((item) => [item.id, item.anchor]),
    ),
    ...SEARCH_ENTRIES.map((entry) => [entry.pageId, entry.anchor]),
    ...MAIN_FAQS.flatMap((faq) =>
      (faq.links ?? []).map((link) => [link.pageId, link.anchor]),
    ),
  ];
  const missing = targets.filter(
    ([pageId, anchor]) =>
      anchor !== undefined &&
      !PAGE_TOC[pageId].some(({ id }) => id === anchor),
  );
  assert.deepEqual(missing, []);
});

test('PAGE_ORDER covers each page exactly once', () => {
  assert.deepEqual([...PAGE_ORDER].sort(), Object.keys(PAGE_TOC).sort());
  assert.equal(new Set(PAGE_ORDER).size, PAGE_ORDER.length);
});

test('AI answers route canonical capability names and every other branch in both languages', () => {
  const branches = [
    {
      name: 'routing',
      query: { zh: '智能路由', en: 'Intelligent Routing' },
      marker: { zh: '六个阶段', en: 'six pipeline stages' },
    },
    {
      name: 'cost',
      query: { zh: '成本智能', en: 'Cost Intelligence' },
      marker: { zh: '只读账本', en: 'strictly read-only ledger' },
    },
    {
      name: 'policy',
      query: { zh: '策略实验室', en: 'Policy Lab' },
      marker: { zh: '五层解耦架构', en: 'isolates Brain' },
    },
    {
      name: 'memory',
      query: { zh: '自适应记忆', en: 'Adaptive Memory' },
      marker: { zh: '双轨记忆', en: 'combines dual-track' },
    },
    {
      name: 'redlines',
      query: { zh: '红线', en: 'redline' },
      marker: { zh: '四大 HARD 架构红线', en: 'follow four HARD redlines' },
    },
    {
      name: 'default',
      query: { zh: '未识别的问题', en: 'unrecognized question' },
      marker: {
        zh: '共同构成 SuperAIDC 的智能能力层',
        en: "form SuperAIDC's intelligent capability layer",
      },
    },
  ];

  for (const { name, query, marker } of branches) {
    for (const lang of ['zh', 'en']) {
      const answer = answerAiQuestion(query[lang], lang);
      assert.ok(
        answer.includes(marker[lang]),
        `${lang} ${name} branch did not include its expected marker: ${answer}`,
      );
      assert.doesNotMatch(answer, prohibitedDeploymentInventory);
    }
  }
});
