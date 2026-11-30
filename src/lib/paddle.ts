/**
 * Paddle Billing (Paddle.js v2) on the pricing page only. Paddle.js loads from Paddle's CDN (Paddle requires this)
 * when the page is idle, or on the first click of a buy button, never on other pages.
 *
 * - Local prices: Paddle.PricePreview fills every [data-price] element. USD from config stays if Paddle can't load.
 * - Checkout: [data-checkout="monthly|annual|founding"] opens the overlay; success goes to /thanks.
 * - Analytics: "Checkout Opened" on open, "Checkout Completed" from Paddle's checkout.completed event.
 *
 * Settings come from the JSON in #paddle-config, written at build time from src/config/site.ts.
 */
type Plan = 'monthly' | 'annual' | 'founding';
interface Config {
  environment: 'sandbox' | 'live';
  token: string;
  prices: { monthly: string; annual: string };
  foundingDiscountId: string;
  successUrl: string;
  locale: string;
  messages: { notReady: string; error: string };
}
interface PaddleEvent { name?: string; data?: unknown }
interface PreviewLineItem { price: { id: string }; formattedTotals: { total: string }; totals: { total: string } }
interface PreviewResult { data: { currencyCode: string; details: { lineItems: PreviewLineItem[] } } }
interface PaddleJs {
  Environment: { set(env: string): void };
  Initialize(opts: { token: string; eventCallback?: (e: PaddleEvent) => void }): void;
  PricePreview(req: { items: { priceId: string; quantity: number }[] }): Promise<PreviewResult>;
  Checkout: { open(opts: Record<string, unknown>): void };
}
declare global { interface Window { Paddle?: PaddleJs; plausible?: (e: string, o?: { props?: Record<string, string> }) => void } }

const PADDLE_JS = 'https://cdn.paddle.com/paddle/v2/paddle.js';
const configEl = document.getElementById('paddle-config');
const config: Config | null = configEl ? JSON.parse(configEl.textContent || 'null') : null;
const status = document.getElementById('checkout-status');

/** False while the token or price IDs are still placeholders: buttons then explain instead of failing. */
const isConfigured = (c: Config | null): c is Config =>
  !!c && !!c.token && !c.token.includes('xxxx') && !Object.values(c.prices).some((id) => !id || id.includes('TODO'));

const say = (text: string) => { if (status) { status.textContent = text; status.hidden = !text; } };
const track = (event: string, props?: Record<string, string>) => window.plausible?.(event, props ? { props } : undefined);

let ready: Promise<PaddleJs> | null = null;
function loadPaddle(c: Config): Promise<PaddleJs> {
  ready ??= new Promise<PaddleJs>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = PADDLE_JS;
    s.async = true;
    s.onload = () => {
      const P = window.Paddle;
      if (!P) return reject(new Error('Paddle.js did not load'));
      if (c.environment === 'sandbox') P.Environment.set('sandbox');
      P.Initialize({
        token: c.token,
        eventCallback: (e) => {
          if (e.name === 'checkout.completed') track('Checkout Completed', { plan: currentPlan });
        },
      });
      resolve(P);
    };
    s.onerror = () => reject(new Error('Paddle.js blocked or offline'));
    document.head.appendChild(s);
  });
  return ready;
}

// ---- local prices -------------------------------------------------------------------------------------------------
function minorUnits(currency: string) {
  return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2;
}
function money(amountMinor: number, currency: string) {
  const digits = minorUnits(currency);
  return new Intl.NumberFormat(config?.locale || 'en', { style: 'currency', currency, maximumFractionDigits: digits })
    .format(amountMinor / 10 ** digits);
}

async function showLocalPrices(P: PaddleJs, c: Config) {
  const res = await P.PricePreview({ items: [c.prices.monthly, c.prices.annual].map((priceId) => ({ priceId, quantity: 1 })) });
  const { currencyCode, details } = res.data;
  const byId = new Map(details.lineItems.map((li) => [li.price.id, li]));
  const monthly = byId.get(c.prices.monthly), annual = byId.get(c.prices.annual);
  if (!monthly || !annual) return;
  const m = Number(monthly.totals.total), a = Number(annual.totals.total);
  const set = (sel: string, text: string) => document.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text));
  set('[data-price="monthly"]', monthly.formattedTotals.total);
  set('[data-price="annual"]', annual.formattedTotals.total);
  set('[data-price="annual-per-month"]', money(Math.round(a / 12), currencyCode));
  if (m > 0) set('[data-price="saving"]', `${Math.round((1 - a / (m * 12)) * 100)}%`);
  document.documentElement.dataset.currency = currencyCode;
}

// ---- checkout -----------------------------------------------------------------------------------------------------
let currentPlan: Plan = 'annual';
async function openCheckout(plan: Plan) {
  if (!isConfigured(config) || (plan === 'founding' && !config.foundingDiscountId)) return say(config?.messages.notReady ?? '');
  say('');
  currentPlan = plan;
  try {
    const P = await loadPaddle(config);
    const priceId = plan === 'monthly' ? config.prices.monthly : config.prices.annual;
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    P.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      ...(plan === 'founding' ? { discountId: config.foundingDiscountId } : {}),
      settings: { displayMode: 'overlay', theme: dark ? 'dark' : 'light', locale: config.locale, successUrl: config.successUrl },
    });
    track('Checkout Opened', { plan });
  } catch {
    say(config.messages.error);
  }
}

document.addEventListener('click', (e) => {
  const btn = (e.target as Element | null)?.closest<HTMLElement>('[data-checkout]');
  if (!btn) return;
  e.preventDefault();
  void openCheckout(btn.dataset.checkout as Plan);
});

// Load Paddle.js once the page is idle, then show local prices. Nothing happens while IDs are placeholders.
if (isConfigured(config)) {
  const c = config;
  const start = () => loadPaddle(c).then((P) => showLocalPrices(P, c)).catch(() => { /* keep USD prices */ });
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 1500);
}

export {};
