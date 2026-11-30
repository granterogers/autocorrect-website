// Pricing checkout test (npm run test:checkout).
// Builds a throwaway copy of the site with test Paddle IDs, serves it, and drives the pricing page against a fake
// Paddle.js (served in place of Paddle's CDN): local prices, overlay checkout, discount, events, /thanks, and what
// happens when Paddle is blocked. It never contacts Paddle. Real sandbox checks: see README, "Paddle".
const { chromium } = require('playwright');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4329;
const BASE = `http://127.0.0.1:${PORT}`;
const FAKE = `
window.__paddle = { env: null, init: null, previews: [], opens: [] };
window.Paddle = {
  Environment: { set: (e) => { window.__paddle.env = e; } },
  Initialize: (o) => { window.__paddle.init = { token: o.token }; window.__paddle.cb = o.eventCallback; },
  PricePreview: async (req) => {
    window.__paddle.previews.push(req);
    const eur = { pri_test_monthly: ['€5.49', '549'], pri_test_annual: ['€39.99', '3999'] };
    return { data: { currencyCode: 'EUR', details: { lineItems: req.items.map((i) => ({
      price: { id: i.priceId }, formattedTotals: { total: eur[i.priceId][0] }, totals: { total: eur[i.priceId][1] } })) } } };
  },
  Checkout: { open: (o) => {
    window.__paddle.opens.push(o);
    setTimeout(() => { window.__paddle.cb({ name: 'checkout.completed', data: {} }); location.href = o.settings.successUrl; }, 300);
  } },
};`;
async function runTests(base) {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  let paddleRequests = 0;
  await ctx.route('https://cdn.paddle.com/**', (r) => { paddleRequests++; r.fulfill({ contentType: 'text/javascript', body: FAKE }); });
  const p = await ctx.newPage();
  const events = [];
  await p.exposeFunction('__rec', (e) => events.push(e));
  await p.addInitScript(() => { window.plausible = (e, o) => window.__rec([e, o && o.props]); });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };

  // Home page must not load Paddle.js at all.
  await p.goto(`${base}/`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  ok(paddleRequests === 0, 'home page does not load Paddle.js');

  const html = await (await p.request.get(`${base}/pricing/`)).text();
  const usdAnnual = (html.match(/data-price="annual"[^>]*>([^<]+)</) || [])[1] || '';
  await p.goto(`${base}/pricing/`, { waitUntil: 'networkidle' });
  ok(usdAnnual.trim() === '$35.99', `USD shown first (${usdAnnual.trim()})`);
  await p.waitForFunction(() => document.documentElement.dataset.currency === 'EUR', null, { timeout: 8000 });
  const st = await p.evaluate(() => ({ env: __paddle.env, init: __paddle.init, previews: __paddle.previews }));
  ok(paddleRequests === 1, 'pricing page loads Paddle.js once, when idle');
  ok(st.env === 'sandbox', 'sandbox environment set');
  ok(st.init && st.init.token === 'test_fake_token', 'initialised with the client token');
  const prices = await p.evaluate(() => [...document.querySelectorAll('[data-price]')].map((e) => [e.dataset.price, e.textContent]));
  console.log('      local prices:', JSON.stringify(prices));
  ok(prices.some(([k, v]) => k === 'annual' && v === '€39.99') && prices.some(([k, v]) => k === 'monthly' && v === '€5.49'), 'local prices replace USD');
  ok(prices.some(([k, v]) => k === 'annual-per-month' && v === '€3.33'), 'per-month figure in local currency');
  ok(prices.some(([k, v]) => k === 'saving' && v === '39%'), 'saving worked out from local prices');
  ok(await p.isVisible('text=37 places left'), 'founding seats counter from config');

  // Founding checkout carries the discount.
  await p.click('[data-checkout="founding"]');
  await p.waitForURL(/\/thanks\/?$/, { timeout: 8000 });
  const opens1 = events.filter((e) => e[0] === 'Checkout Opened');
  ok(opens1.length === 1 && opens1[0][1].plan === 'founding', 'Checkout Opened event (founding)');
  ok(events.some((e) => e[0] === 'Checkout Completed'), 'Checkout Completed event from Paddle callback');
  ok(/\/thanks\/?$/.test(new URL(p.url()).pathname), `redirected to /thanks (${p.url()})`);

  // Annual checkout: overlay settings and price ID.
  await p.goto(`${base}/pricing/`, { waitUntil: 'networkidle' });
  await p.evaluate(() => { window.Paddle.Checkout.open = (o) => window.__paddle.opens.push(o); });
  await p.waitForFunction(() => window.__paddle && window.__paddle.init);
  await p.click('[data-checkout="annual"]');
  await p.waitForTimeout(300);
  const open = await p.evaluate(() => window.__paddle.opens.at(-1));
  ok(open.items[0].priceId === 'pri_test_annual' && open.settings.displayMode === 'overlay', 'annual opens overlay with annual price ID');
  ok(!('discountId' in open), 'no discount on normal annual checkout');
  ok(/\/thanks\/?$/.test(open.settings.successUrl), `successUrl ${open.settings.successUrl}`);

  // Monthly toggle + checkout.
  await p.click('label[for="bill-monthly"]');
  await p.click('[data-checkout="monthly"]');
  await p.waitForTimeout(300);
  const open2 = await p.evaluate(() => window.__paddle.opens.at(-1));
  ok(open2.items[0].priceId === 'pri_test_monthly', 'monthly opens with monthly price ID');

  // Paddle blocked: USD stays, button explains.
  const ctx2 = await b.newContext();
  await ctx2.route('https://cdn.paddle.com/**', (r) => r.abort());
  const p2 = await ctx2.newPage();
  await p2.goto(`${base}/pricing/`, { waitUntil: 'networkidle' });
  await p2.waitForTimeout(2500);
  ok((await p2.textContent('[data-price="annual"]')).trim() === '$35.99', 'Paddle blocked: USD prices stay');
  await p2.click('[data-checkout="annual"]');
  await p2.waitForSelector('#checkout-status:not([hidden])');
  console.log('      message:', (await p2.textContent('#checkout-status')).trim());
  ok(true, 'Paddle blocked: visible error message');

  ok(errors.length === 0, 'no page errors ' + (errors.join('; ') || ''));
  await b.close();
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'checkout-test-'));
  const skip = new Set(['node_modules', 'dist', '.git', 'previews', '.astro']);
  fs.cpSync(ROOT, dir, { recursive: true, filter: (s) => !skip.has(path.basename(s)) });
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(dir, 'node_modules'), 'dir');
  const cfg = path.join(dir, 'src/config/site.ts');
  fs.writeFileSync(cfg, fs.readFileSync(cfg, 'utf8')
    .replace(/sandbox: 'pri_[^']*monthly[^']*'/, "sandbox: 'pri_test_monthly'")
    .replace(/sandbox: 'pri_[^']*annual[^']*'/, "sandbox: 'pri_test_annual'")
    .replace(/paddleDiscountId: \{ sandbox: '[^']*'/, "paddleDiscountId: { sandbox: 'dsc_test_founding'")
    .replace(/seatsLeft: [^,]*,/, 'seatsLeft: 37 as number | null,')
    .replace(/foundingMember: \w+/, 'foundingMember: true'));
  const env = { ...process.env, PUBLIC_PADDLE_ENV: 'sandbox', PUBLIC_PADDLE_CLIENT_TOKEN_SANDBOX: 'test_fake_token', SITE_URL: BASE, BASE_PATH: '/', PUBLIC_PLAUSIBLE_DOMAIN: '' };
  const build = spawnSync('npx', ['astro', 'build'], { cwd: dir, env, stdio: 'inherit' });
  if (build.status !== 0) throw new Error('build failed');
  const server = spawn('npx', ['astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], { cwd: dir, env, stdio: 'ignore' });
  try {
    for (let i = 0; i < 40; i++) { try { if ((await fetch(BASE)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
    await runTests(BASE);
  } finally {
    server.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
