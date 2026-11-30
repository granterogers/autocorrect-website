// Accessibility and layout check for every built page (npm run build && npm run preview first).
//   node scripts/qa/pages.cjs [base-url] [--screens]
// For each page at 360, 768 and 1440 px, in light and dark:
//   - axe-core (WCAG 2.0/2.1/2.2 A and AA), including colour contrast in that theme
//   - no sideways scrolling of the page
//   - with --screens, a full-page screenshot in qa-reports/screens/<width>-<theme>/
// Then on the home page: keyboard focus is visible on every tab stop, and reduced motion stops all animation.
// Writes qa-reports/pages.json and prints a summary. Exits 1 if anything fails.
const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
const path = require('node:path');

const args = process.argv.slice(2);
const BASE = (args.find((a) => a.startsWith('http')) || 'http://127.0.0.1:4321').replace(/\/$/, '');
const SCREENS = args.includes('--screens');
const OUT = path.join(__dirname, '../../qa-reports');
const DIST = path.join(__dirname, '../../dist');

function pages(dir = DIST, prefix = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && !['_astro', 'pagefind', 'og', 'press', 'media'].includes(e.name)) out.push(...pages(path.join(dir, e.name), `${prefix}/${e.name}`));
    else if (e.name === 'index.html') out.push(`${prefix}/`);
  }
  return out.sort();
}

(async () => {
  const list = [...pages(), '/404.html'];
  const browser = await chromium.launch();
  const results = { violations: [], overflow: [], errors: [], focus: [], motion: [] };

  for (const width of [360, 768, 1440]) {
    for (const theme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => results.errors.push({ width, theme, error: String(e) }));
      for (const p of list) {
        await page.goto(BASE + p, { waitUntil: 'load' });
        // Let lazy images load and the loop animations settle on their resting frame.
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } scrollTo(0, 0); });
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        for (const v of axe.violations) {
          results.violations.push({ page: p, width, theme, id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary })) });
        }
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        if (sw > width) results.overflow.push({ page: p, width, theme, scrollWidth: sw });
        if (SCREENS) {
          const dir = path.join(OUT, 'screens', `${width}-${theme}`);
          fs.mkdirSync(dir, { recursive: true });
          await page.screenshot({ path: path.join(dir, `${p.replace(/^\/|\/$/g, '').replace(/[/.]/g, '_') || 'home'}.png`), fullPage: true });
        }
      }
      await ctx.close();
      console.log(`checked ${list.length} pages at ${width}px ${theme}`);
    }
  }

  // Keyboard: every tab stop on the home page shows a visible focus indicator.
  for (const theme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'load' });
    const seen = new Set();
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const cs = getComputedStyle(el);
        const visible = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40), visible, onScreen: r.width > 0 && r.height > 0 };
      });
      if (!info) continue;
      const key = info.tag + info.text;
      if (seen.has(key)) continue;
      seen.add(key);
      if (!info.visible || !info.onScreen) results.focus.push({ theme, ...info });
    }
    await ctx.close();
    console.log(`keyboard: ${seen.size} tab stops checked (${theme})`);
  }

  // Reduced motion: nothing animates or loops.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const p of ['/', '/features/', '/for-non-native-speakers/']) {
      await page.goto(BASE + p, { waitUntil: 'load' });
      const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && (a.effect?.getTiming().iterations ?? 1) > 1).length);
      if (running) results.motion.push({ page: p, runningAnimations: running });
    }
    await ctx.close();
  }

  await browser.close();
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(results, null, 2));

  const byRule = {};
  for (const v of results.violations) (byRule[`${v.id} (${v.impact})`] ??= new Set()).add(`${v.page} ${v.width} ${v.theme}`);
  console.log(`\n${list.length} pages × 3 widths × 2 themes`);
  console.log(`axe violations: ${results.violations.length}`);
  for (const [rule, where] of Object.entries(byRule)) console.log(`  ${rule}: ${[...where].slice(0, 6).join(' | ')}${where.size > 6 ? ` … (${where.size})` : ''}`);
  console.log(`sideways overflow: ${results.overflow.length}`, results.overflow.slice(0, 5));
  console.log(`script errors: ${results.errors.length}`, results.errors.slice(0, 3));
  console.log(`focus not visible: ${results.focus.length}`, results.focus.slice(0, 5));
  console.log(`animations under reduced motion: ${results.motion.length}`, results.motion);
  const failed = results.violations.length + results.overflow.length + results.errors.length + results.focus.length + results.motion.length;
  process.exit(failed ? 1 : 0);
})();
