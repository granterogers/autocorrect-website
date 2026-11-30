/**
 * Everything about the product that might change lives here: name, prices, Paddle IDs, flags, download, requirements
 * and the measured numbers. Words and sentences live in src/i18n/ui and src/content, and use {product}, {annualPrice}
 * and the other tokens in lib/fill.ts, so renaming or repricing is a change to this file only.
 */
import release from './release.json';

// Reads Vite's env (PUBLIC_* from .env) and the process environment, so it also works when the Markdown plugin
// loads this file from astro.config. A variable set in the shell or on Cloudflare wins.
const viteEnv: Record<string, string | undefined> = (import.meta as { env?: Record<string, string> }).env ?? {};
const procEnv: Record<string, string | undefined> = typeof process !== 'undefined' ? process.env : {};
const env = new Proxy({} as Record<string, string | undefined>, { get: (_t, k: string) => procEnv[k] ?? viteEnv[k] });

export type PaddleEnv = 'sandbox' | 'live';
const paddleEnv: PaddleEnv = env.PUBLIC_PADDLE_ENV === 'live' ? 'live' : 'sandbox';

export const site = {
  // ---- Name and contact -----------------------------------------------------------------------------------------
  product: {
    name: 'Global Autocorrect', // TODO(Grant): final name. This one line renames the whole site.
    tagline: 'Typo-free English in every Windows app. Privately.',
    domain: 'example.com', // TODO(Grant): final domain
    folderName: 'GlobalAutocorrect', // the app's folder under %LOCALAPPDATA%\Programs and %APPDATA%
  },

  // ---- Default shortcuts (all can be changed in the app's Settings › Shortcuts) -----------------------------------
  shortcuts: {
    pause: 'Ctrl+Alt+P',
    undo: 'Ctrl+Alt+Z',
    englishMode: 'Ctrl+Alt+E', // TODO(Grant): the English-mode shortcut isn't in the app yet; set its real default
  },
  emails: {
    support: 'support@example.com', // TODO(Grant)
    press: 'press@example.com', // TODO(Grant)
  },
  publisher: {
    legalName: 'Grant Rogers', // TODO(Grant): must match the code-signing certificate and Paddle account
    maker: 'Grant Rogers',
    country: 'United Kingdom',
  },

  // ---- Prices (USD; Paddle shows local prices on top) -------------------------------------------------------------
  pricing: {
    currency: 'USD',
    monthly: {
      amount: 4.99,
      paddlePriceId: { sandbox: 'pri_TODO_monthly_sandbox', live: 'pri_TODO_monthly_live' },
    },
    annual: {
      amount: 35.99,
      paddlePriceId: { sandbox: 'pri_TODO_annual_sandbox', live: 'pri_TODO_annual_live' },
    },
    trialDays: 14,
    refundDays: 30,
    maxPcs: 3,
    licenceGraceDays: 30,
    founding: {
      firstYearAmount: 24,
      seatsLeft: null as number | null, // shown only when set
      paddleDiscountId: { sandbox: '', live: '' },
    },
  },

  // ---- Paddle ------------------------------------------------------------------------------------------------------
  paddle: {
    environment: paddleEnv,
    clientToken:
      paddleEnv === 'live' ? env.PUBLIC_PADDLE_CLIENT_TOKEN_LIVE ?? '' : env.PUBLIC_PADDLE_CLIENT_TOKEN_SANDBOX ?? '',
    customerPortalUrl: 'https://customer-portal.paddle.com/TODO', // TODO(Grant): from Paddle > Checkout settings
  },

  // ---- Switches ------------------------------------------------------------------------------------------------
  flags: {
    foundingMember: true,
    storeBadge: false,
    winget: false,
    smartScreenNotice: true,
    testimonials: true, // the section still hides itself while the testimonials file is empty
    signedApp: true, // TODO(Grant): the trust strip says "Signed app"; true only once the installer is signed
    showTodos: env.PUBLIC_SHOW_TODOS !== 'false',
  },

  // ---- Download ------------------------------------------------------------------------------------------------
  download: {
    ...release,
    storeUrl: '', // TODO(Grant): Microsoft Store listing
    wingetId: '', // TODO(Grant): e.g. Publisher.Product
    emailLinkFormUrl: '', // optional form that emails the link; empty = mailto: link
  },

  // ---- System requirements (facts; the sentences are in i18n) ----------------------------------------------------
  requirements: {
    windows: ['10', '11'],
    arch: '64-bit (x64)',
    gpu: {
      vendor: 'NVIDIA',
      minimum: 'GeForce GTX 16 or RTX 20 series, or newer', // CUDA 13 build: Turing (compute 7.5) and later
      memoryGB: 6,
    },
    cpuFallback: true,
    aiMemoryGB: 4, // ordinary memory used while the model is loaded
    diskGB: 8,
  },

  // ---- Measured numbers, each with its source -------------------------------------------------------------------
  facts: {
    cleanupMs: {
      value: 177,
      source: 'App README "Measured accuracy and speed": typical (median) AI clean-up on the 200 held-out messages, 30 Oct 2026, RTX PRO 2000.',
    },
    fixedPercent: {
      value: 92.9,
      source: 'docs/metrics/holdout-2026-10-30.md in the app repo: 468 of 504 slips fixed on 200 messages not used for tuning.',
    },
    falseChangeOneIn: {
      value: 1300,
      source: 'docs/metrics/holdout-2026-10-30.md: 2 false edits in 2,581 correct words (0.08%).',
    },
    heldOutMessages: { value: 200, source: 'Same holdout set.' },
    bytesSent: { value: 0, source: 'Design of the app: typed text never leaves the PC (requirement 8.6).' },
    measuredOn: '2026-10-30',
  },

  // ---- Analytics -------------------------------------------------------------------------------------------------
  analytics: {
    plausibleDomain: env.PUBLIC_PLAUSIBLE_DOMAIN ?? '',
    plausibleScript: 'https://plausible.io/js/script.js',
  },

  // ---- Media (empty = placeholder slot) --------------------------------------------------------------------------
  media: {
    // 1600×1000, 30 s, muted loop. Recorded from the real app and AI model (no stand-in), 30 Nov 2026.
    heroVideo: { mp4: '/media/demo.mp4', webm: '/media/demo.webm', captions: '/media/demo.vtt', poster: '/media/demo-poster.png' },
  },
} as const;

export type Site = typeof site;
