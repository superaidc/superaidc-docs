import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright'));
} catch {
  console.error('Playwright is required for browser verification. Run: npm install --no-save playwright');
  process.exit(1);
}

const baseUrl = process.env.TOPICS_URL || 'http://127.0.0.1:5173/';
const reportDir = fileURLToPath(new URL('../.gstack/browser-verification/', import.meta.url));
await mkdir(reportDir, { recursive: true });
const checks = [];
const browser = await chromium.launch({ headless: true });

function track(page, label) {
  const errors = [];
  const failed = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', (request) => failed.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText}`));
  return { errors, failed, label };
}

function assertClean(result) {
  assert.deepEqual(result.errors, [], result.label);
  assert.deepEqual(result.failed, [], result.label);
}

try {
  const normal = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await normal.newPage();
  const normalTrack = track(page, 'normal');
  await page.goto(baseUrl, { waitUntil: 'networkidle' });

  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'BODY', 'initial load must not move focus to the H1');
  assert.equal(await page.evaluate(() => document.querySelector('main h1')?.matches(':focus-visible')), false, 'H1 must not render a focus ring on load');
  checks.push('initial load keeps focus on body with no heading focus ring');

  const copyPageButton = page.getByRole('button', { name: '复制页面', exact: true });
  await copyPageButton.click();
  await page.getByRole('status').filter({ hasText: '已复制' }).first().waitFor();
  assert.equal(await copyPageButton.getAttribute('aria-label'), '复制页面');
  assert.ok((await page.evaluate(() => navigator.clipboard.readText())).includes('面向每一次 AI 请求的智能能力层'));
  checks.push('clipboard success with stable accessible name and external live region');

  const codeCopyButton = page.locator('#get-started').getByRole('button', { name: '复制', exact: true }).first();
  await codeCopyButton.click();
  await page.locator('#get-started').getByRole('status').filter({ hasText: '已复制' }).first().waitFor();
  assert.equal(await codeCopyButton.getAttribute('aria-label'), '复制');
  checks.push('code clipboard success and live feedback');

  await page.getByRole('button', { name: '搜索文档', exact: true }).click();
  const searchDialog = page.getByRole('dialog');
  await searchDialog.getByPlaceholder(/搜索智能路由/).fill('成本');
  await searchDialog.getByPlaceholder(/搜索智能路由/).dispatchEvent('keydown', { key: 'Enter', isComposing: true, keyCode: 229 });
  assert.equal(await searchDialog.count(), 1);
  assert.ok(await searchDialog.getByRole('button').count() >= 2);
  await searchDialog.getByRole('button').last().focus();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'INPUT');
  await searchDialog.focus();
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes('成本智能')), true);
  await page.mouse.click(10, 300);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.querySelector('[role="dialog"]')?.contains(document.activeElement)), true);
  await page.evaluate(() => document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', isComposing: true, bubbles: true })));
  assert.equal(await searchDialog.count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(() => document.body.style.overflow), '');
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), '搜索文档');
  checks.push('search wrap, backdrop recovery, composing Escape, and focus restoration');

  await page.getByRole('button', { name: '搜索文档', exact: true }).click();
  await page.getByPlaceholder(/搜索智能路由/).fill('成本智能只读成本账本');
  await page.getByPlaceholder(/搜索智能路由/).press('Enter');
  await page.getByRole('heading', { name: '成本智能', exact: true }).waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === 'H1');
  checks.push('Enter selects the first search result and focuses the destination H1');

  await page.locator('header button').filter({ hasText: 'SuperAIDC' }).first().click();
  await page.getByRole('heading', { name: '面向每一次 AI 请求的智能能力层', exact: true }).waitFor();
  await page.getByPlaceholder('还有其他关于 SuperAIDC 的问题？输入并提问...').fill('什么是智能路由');
  await page.getByRole('button', { name: '提问', exact: true }).click();
  const askDialog = page.getByRole('dialog');
  await askDialog.waitFor();
  assert.ok(await askDialog.getByRole('status').count() > 0);
  await askDialog.getByRole('button', { name: '关闭问答', exact: true }).focus();
  const scrollBefore = await page.evaluate(() => scrollY);
  await page.evaluate(() => {
    window.__openedUrls = [];
    window.open = (url) => {
      window.__openedUrls.push(url);
      return null;
    };
  });
  await page.keyboard.press('q');
  await page.keyboard.press('g');
  await page.keyboard.press('l');
  assert.equal(await page.evaluate(() => scrollY), scrollBefore);
  assert.deepEqual(await page.evaluate(() => window.__openedUrls), []);
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'zh-CN');
  assert.equal(await askDialog.evaluate((dialog) => dialog.textContent.match(/什么是智能路由/g)?.length), 1);
  for (const question of ['六层路由分别是哪六层？', 'FinOps 如何导出 FOCUS 1.4？', 'RSI 的 G0–G6 门禁是什么？', '什么是四大 HARD 红线？']) {
    await askDialog.locator('input').fill(question);
    await askDialog.getByRole('button', { name: '发送', exact: true }).click();
  }
  await page.waitForFunction(() => document.querySelector('[role="dialog"] .overflow-y-auto')?.scrollTop > 0);
  assert.equal(await askDialog.locator('.overflow-y-auto').evaluate((element) => element.scrollTop + element.clientHeight >= element.scrollHeight - 2), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(() => document.body.style.overflow), '');
  checks.push('overlay shortcuts suppressed and Ask history not duplicated');

  await page.getByRole('button', { name: /下一节/ }).click();
  await page.getByRole('heading', { name: '智能路由', exact: true }).waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === 'H1');
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'H1');
  await page.getByRole('button', { name: /上一节/ }).click();
  await page.getByRole('heading', { name: '面向每一次 AI 请求的智能能力层', exact: true }).waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === 'H1');
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'H1');
  checks.push('page navigation moves focus to the new H1');

  await page.getByRole('button', { name: '搜索文档', exact: true }).click();
  await page.getByPlaceholder(/搜索智能路由/).fill('成本智能');
  await page.getByRole('dialog').locator('button').filter({ hasText: '成本智能只读成本账本' }).first().click();
  await page.getByRole('heading', { name: '成本智能', exact: true }).waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === 'H1');
  assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'H1');
  checks.push('search navigation restores focus to the destination H1');

  await page.locator('header button').filter({ hasText: 'SuperAIDC' }).first().click();
  await page.getByRole('heading', { name: '面向每一次 AI 请求的智能能力层', exact: true }).waitFor();
  await page.locator('header button').filter({ hasText: '实测' }).first().click();
  await page.waitForFunction(() => {
    const current = document.querySelector('aside [aria-current]');
    return current?.textContent?.includes('SuperAIDC 能力总览');
  });
  assert.equal(await page.locator('aside').first().locator('[aria-current]').count(), 1);
  await page.getByRole('button', { name: '快速部署与接入', exact: true }).click();
  await page.locator('aside').nth(1).getByRole('button', { name: '常见问题', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('aside [aria-current]')?.textContent?.includes('常见问题 FAQ'));
  checks.push('sidebar highlight follows anchors and scroll-spy');

  await page.getByRole('button', { name: '更多复制选项', exact: true }).click();
  assert.equal(await page.getByRole('button', { name: '更多复制选项', exact: true }).getAttribute('aria-expanded'), 'true');
  await page.getByRole('button', { name: '查看平台规范', exact: true }).focus();
  await page.keyboard.press('Tab');
  await page.waitForFunction(() => document.querySelector('button[aria-label="更多复制选项"]')?.getAttribute('aria-expanded') === 'false');
  assert.equal(await page.getByRole('button', { name: '更多复制选项', exact: true }).getAttribute('aria-expanded'), 'false');
  await page.getByRole('button', { name: '更多复制选项', exact: true }).click();
  await page.mouse.click(10, 300);
  await page.waitForFunction(() => document.querySelector('button[aria-label="更多复制选项"]')?.getAttribute('aria-expanded') === 'false');
  assert.equal(await page.getByRole('button', { name: '更多复制选项', exact: true }).getAttribute('aria-expanded'), 'false');
  checks.push('copy dropdown closes on Tab-out and outside pointerdown');

  await page.getByRole('button', { name: '路由 Trace 追踪', exact: true }).click();
  await page.locator('.trace-journey > li').first().waitFor();
  await page.waitForTimeout(850);
  assert.equal(await page.evaluate(() => document.getAnimations().filter((animation) => animation.effect?.target?.closest('.trace-journey') && animation.playState === 'running').length), 0);
  await page.getByRole('button', { name: '体系全景地图', exact: true }).click();
  assert.equal(await page.locator('.topics-capability').filter({ hasText: '模型网关' }).getAttribute('aria-pressed'), null);
  const tileBoxes = await page.locator('.topics-capability').evaluateAll((tiles) => tiles.map((tile) => {
    const rect = tile.getBoundingClientRect();
    return [rect.x, rect.y, rect.width, rect.height];
  }));
  await page.locator('.topics-capability').filter({ hasText: '成本智能' }).first().click();
  await page.mouse.move(10, 10);
  await page.waitForTimeout(200);
  const tileBoxesAfter = await page.locator('.topics-capability').evaluateAll((tiles) => tiles.map((tile) => {
    const rect = tile.getBoundingClientRect();
    return [rect.x, rect.y, rect.width, rect.height];
  }));
  assert.deepEqual(tileBoxesAfter, tileBoxes);
  const muted = await page.locator('.topics-capability[data-muted="true"]').first().evaluate((tile) => ({ opacity: getComputedStyle(tile).opacity, filter: getComputedStyle(tile).filter }));
  assert.equal(muted.opacity, '1');
  assert.ok(muted.filter.includes('0.35'));
  assert.equal(await page.locator('.live-dot').first().evaluate((dot) => getComputedStyle(dot.parentElement).color), 'rgb(4, 120, 87)');
  checks.push('finite Trace, gateway semantics, stable tiles, readable muted state and success text');

  const svgOverflow = await page.evaluate(() => {
    const svg = document.querySelector('svg[role="img"]');
    const rects = [...svg.querySelectorAll('rect')].map((rect) => ({ x: Number(rect.getAttribute('x')), y: Number(rect.getAttribute('y')), width: Number(rect.getAttribute('width')), height: Number(rect.getAttribute('height')) }));
    return [...svg.querySelectorAll('text')].flatMap((text) => {
      const box = text.getBBox();
      const card = rects.filter((rect) => rect.width > 100 && rect.height > 40 && box.x >= rect.x && box.x <= rect.x + rect.width && box.y >= rect.y && box.y <= rect.y + rect.height).sort((a, b) => a.width - b.width)[0];
      return card && box.x + box.width > card.x + card.width - 4 ? [{ text: text.textContent.trim(), end: box.x + box.width, right: card.x + card.width }] : [];
    });
  });
  assert.deepEqual(svgOverflow, []);
  await page.getByTitle('Switch to English (L)').click();
  const svgOverflowEnglish = await page.evaluate(() => {
    const svg = document.querySelector('svg[role="img"]');
    const rects = [...svg.querySelectorAll('rect')].map((rect) => ({ x: Number(rect.getAttribute('x')), y: Number(rect.getAttribute('y')), width: Number(rect.getAttribute('width')), height: Number(rect.getAttribute('height')) }));
    return [...svg.querySelectorAll('text')].flatMap((text) => {
      const box = text.getBBox();
      const card = rects.filter((rect) => rect.width > 100 && rect.height > 40 && box.x >= rect.x && box.x <= rect.x + rect.width && box.y >= rect.y && box.y <= rect.y + rect.height).sort((a, b) => a.width - b.width)[0];
      return card && box.x + box.width > card.x + card.width - 4 ? [{ text: text.textContent.trim(), end: box.x + box.width, right: card.x + card.width }] : [];
    });
  });
  assert.deepEqual(svgOverflowEnglish, []);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  assertClean(normalTrack);
  await page.screenshot({ path: `${reportDir}final-desktop.png` });
  checks.push('bilingual SVG containment, no overflow, clean console and network');
  await normal.close();

  const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  const reducedTrack = track(reducedPage, 'reduced');
  await reducedPage.goto(baseUrl, { waitUntil: 'networkidle' });
  assert.equal(await reducedPage.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
  assert.equal(await reducedPage.locator('.live-dot').first().evaluate((dot) => getComputedStyle(dot, '::after').display), 'none');
  await reducedPage.getByRole('button', { name: '路由 Trace 追踪', exact: true }).click();
  await reducedPage.locator('.trace-journey > li').first().waitFor();
  assert.equal(await reducedPage.locator('.trace-journey > li').first().evaluate((element) => getComputedStyle(element).animationName), 'none');
  const reducedScroll = await reducedPage.evaluate(async () => {
    document.getElementById('get-started').scrollIntoView({ behavior: 'auto' });
    await new Promise((resolve) => setTimeout(resolve, 100));
    return { top: document.getElementById('get-started').getBoundingClientRect().top, y: scrollY, transition: getComputedStyle(document.querySelector('.trace-journey')).transitionProperty };
  });
  assert.ok(Math.abs(reducedScroll.top - 136) <= 2);
  assert.equal(reducedScroll.transition, 'none');
  assertClean(reducedTrack);
  await reduced.close();
  checks.push('reduced-motion static Trace and stable instant anchors');

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mobilePage = await mobile.newPage();
  const mobileTrack = track(mobilePage, 'mobile');
  await mobilePage.goto(baseUrl, { waitUntil: 'networkidle' });
  const touch = await mobilePage.evaluate(() => {
    const visible = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== 'hidden';
    };
    const controls = [...document.querySelectorAll('button,input,select,textarea,[role="button"]')].filter(visible);
    return {
      coarse: matchMedia('(pointer: coarse)').matches,
      undersized: controls.filter((element) => element.getBoundingClientRect().height < 44 || (element.hasAttribute('aria-label') && element.getBoundingClientRect().width < 44)).map((element) => ({ text: (element.textContent || element.getAttribute('aria-label') || '').trim().slice(0, 30), width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height })),
      footerLinks: [...document.querySelectorAll('footer a')].filter(visible).map((element) => element.getBoundingClientRect().height),
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  assert.equal(touch.coarse, true);
  assert.deepEqual(touch.undersized, []);
  assert.ok(touch.footerLinks.every((height) => height >= 44));
  assert.equal(touch.overflow, 0);
  const drawerTrigger = mobilePage.getByRole('button', { name: '打开导航菜单', exact: true });
  assert.equal(await drawerTrigger.getAttribute('aria-expanded'), 'false');
  await drawerTrigger.tap();
  assert.equal(await drawerTrigger.getAttribute('aria-expanded'), 'true');
  await mobilePage.getByRole('button', { name: '快速部署与接入', exact: true }).tap();
  await mobilePage.waitForFunction(() => Math.abs(document.getElementById('get-started').getBoundingClientRect().top - 154) <= 2);
  await mobilePage.waitForFunction(() => document.activeElement?.tagName === 'H2' && document.activeElement?.textContent?.includes('快速开始'));
  assert.equal(await mobilePage.evaluate(() => document.body.style.overflow), '');
  assertClean(mobileTrack);
  await mobile.close();
  checks.push('all visible mobile controls meet 44px and drawer anchors align');

  const drawerContext = await browser.newContext({ viewport: { width: 800, height: 900 } });
  const drawerPage = await drawerContext.newPage();
  await drawerPage.goto(baseUrl, { waitUntil: 'networkidle' });
  await drawerPage.getByRole('button', { name: '打开导航菜单', exact: true }).click();
  assert.equal(await drawerPage.evaluate(() => document.body.style.overflow), 'hidden');
  await drawerPage.setViewportSize({ width: 1280, height: 900 });
  await drawerPage.waitForFunction(() => document.body.style.overflow === '');
  assert.equal(await drawerPage.getByRole('dialog').count(), 0);
  checks.push('drawer crossing the desktop breakpoint releases scroll lock');
  await drawerContext.close();

  const darkContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const darkPage = await darkContext.newPage();
  const darkTrack = track(darkPage, 'dark');
  await darkPage.goto(baseUrl, { waitUntil: 'networkidle' });
  await darkPage.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await darkPage.waitForFunction(() => document.documentElement.classList.contains('dark'));
  const tileLightness = await darkPage.evaluate(() => [...document.querySelectorAll('.topics-capability')].map((tile) => {
    const match = getComputedStyle(tile).backgroundColor.match(/ok(?:lab|lch)\(\s*([\d.]+)/);
    return match ? Number(match[1]) : null;
  }));
  assert.ok(tileLightness.length >= 5, 'all capability tiles render in dark mode');
  assert.ok(tileLightness.every((lightness) => lightness !== null && lightness < 0.5), `class-based dark mode must drive dark tile tints, got ${JSON.stringify(tileLightness)}`);
  assertClean(darkTrack);
  await darkContext.close();
  checks.push('class-based dark mode renders readable dark capability tiles');

  console.log(JSON.stringify({ status: 'PASS', checks }, null, 2));
} finally {
  await browser.close();
}
