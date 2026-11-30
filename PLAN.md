# Website plan (Phase 0)

The spec is `BRIEF.md`. This file is the plan for building it. `{{PRODUCT}}` means the product name from `src/config/site.ts`.

Status: **Phase 4 done** (quality pass). Results and the full list of inputs needed: `QA.md`. Remaining work is the inputs listed there.

---

## 1. Design directions

The visual comparison of all three is in the design sheet artifact (link in the Phase 0 report). Each direction uses the
same "before/after" motif: a typed line with a slip that quietly corrects itself. It is CSS-only, and under
`prefers-reduced-motion` it shows the corrected line straight away, with the slip shown as a static strike-through.

### A. Quiet utility (recommended)
Looks like a well-made part of Windows 11, so the real app screenshots sit naturally on the page.
- **Colour:** cool neutral greys with a slight blue tint, layered surfaces like Windows 11's Mica. One accent: the app's
  own blue (deepened for AA contrast on white, lightened for dark mode).
- **Type:** Atkinson Hyperlegible Next for everything, 18px base. It was designed by the Braille Institute so that
  similar letters (l, I, 1; rn, m) never look alike: helpful for readers whose first language isn't English, and fitting
  for a product about getting letters right.
- **Motif:** the slip sits in a Windows-style text box with a blinking caret; a soft underline appears, then the word
  changes and a small "fixed" tick fades in.
- **Risk:** can look plain. Spacing and typography have to carry it.

### B. Proofread
Paper and ink: feels like careful writing more than software.
- **Colour:** cool paper white (not cream), ink-navy text, one accent: an editor's correction green.
- **Type:** Newsreader (serif) for headings, Public Sans for body.
- **Motif:** proofreader's marks. The slip is struck through and the correction appears above it with a caret mark, as
  an editor would write it, then the line settles into clean text.
- **Risk:** serif headings lean editorial and less "Windows app"; screenshots look less at home.

### C. Keycap
Tactile and keyboard-led: built around the Tab key.
- **Colour:** light grey with keycap-shaped surfaces, near-black text, one accent: amber, used as a fill behind dark
  text (amber text on white fails contrast).
- **Type:** IBM Plex Sans for body, IBM Plex Mono for the typed lines.
- **Motif:** typed monospace line, faint ghost-text completion, and a Tab keycap that presses down to accept it.
- **Risk:** reads as a developer tool; less welcoming to the non-native-speaker audience.

Recommendation: **A**, which suits the "calm, trustworthy, indie Windows utility" brief best, has the strongest
accessibility story and reuses the app's existing colour. B's correction mark could be borrowed as the motif if you like it.

---

## 2. File and folder structure

```
autocorrect-website/
├─ BRIEF.md  PLAN.md  README.md
├─ astro.config.mjs        site URL + base path from env, so Cloudflare Pages and GitHub Pages both work
├─ package.json  tsconfig.json  .env.example
├─ public/
│  ├─ _headers  _redirects  Cloudflare Pages only; ignored elsewhere
│  ├─ favicon.svg
│  ├─ media/               placeholder posters, demo slots (labelled with the size needed)
│  └─ press/               logo and screenshot downloads (placeholders)
├─ scripts/                qa.mjs (axe + screenshots at 360/768/1440, light/dark), links, lighthouse
└─ src/
   ├─ config/
   │  ├─ site.ts           name, tagline, domain, emails, publisher, prices, Paddle IDs (sandbox + live), feature
   │  │                    flags, download URL/version/size, system requirements, accuracy numbers with sources
   │  └─ release.json      version, URL, SHA-256, size; the app's release pipeline can overwrite this file
   ├─ i18n/
   │  ├─ locales.ts        ['en'] today; add 'fr' etc. later
   │  ├─ ui/en.ts          every UI string: nav, buttons, labels, aria text
   │  └─ index.ts          t(), localisedPath(), alternates() for hreflang
   ├─ content.config.ts    collections + schemas (a typo in a content file fails the build)
   ├─ content/
   │  ├─ pages/en/         copy for each page: home.yaml, pricing.yaml, download.yaml, features.mdx, privacy.mdx,
   │  │                    for-non-native-speakers.mdx, how-we-measure.mdx, about.mdx, press.mdx, thanks.mdx, legal/*.mdx
   │  ├─ faq/en.yaml       FAQ items, tagged for home / pricing / compare
   │  ├─ compare/          grammarly.yaml, languagetool.yaml, lightkey.yaml, windows-text-suggestions.yaml
   │  │                    (prices, "checked on" date, sources, strengths, "verify before publishing" flag)
   │  ├─ docs/en/*.mdx     help centre, ordered by front-matter
   │  ├─ blog/en/*.mdx     articles (draft: true hides them from the build)
   │  ├─ changelog/*.md    one file per release: version, date, summary; pipeline-friendly
   │  ├─ testimonials/en.yaml   empty list → the section is hidden
   │  ├─ network/connections.yaml   every connection the app makes, for /privacy
   │  └─ apps/tested.yaml  the "Tested in" grid
   ├─ components/          no text inside: everything comes from content or i18n/ui
   ├─ layouts/             Base, Page, Docs (sidebar + search), Article, Legal
   ├─ views/               one view per page, taking a locale; English routes are thin wrappers over these
   ├─ pages/               routes: index, features, pricing, download, thanks, compare/[slug], docs/[...slug],
   │                       blog/[...slug], changelog, legal/[slug], og/[...slug].png, rss feeds, robots.txt, 404
   ├─ lib/                 paddle.ts (lazy load, price previews, checkout), analytics.ts, jsonld.ts, format.ts
   └─ styles/              tokens.css (both themes), base.css, prose.css
```

**i18n:** English lives at `/`, without a prefix. A translation is a new locale folder in `content/*/` plus a one-line
route wrapper under `src/pages/fr/`. No component changes. Each page lists `hreflang` alternates only for locales that
actually have it, so a half-translated site is still correct.

**Portability:** the output is plain static files. Nothing depends on Cloudflare: `_headers` and `_redirects` just add
caching and security headers there. On GitHub Pages, set `SITE_URL` and `BASE_PATH` and the links still work.

---

## 3. Libraries (kept few)

| Library | Why | Ships JS to visitors? |
|---|---|---|
| `astro`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `@astrojs/check`, `typescript` | the site itself | no |
| `pagefind` | docs search, built at compile time | only on /docs, loaded on first use |
| `@fontsource-variable/*` | self-hosted fonts (one family for A) | fonts only |
| `satori` + `@resvg/resvg-js` | OG/Twitter images at build time | no |
| Paddle.js v2 | checkout + price previews. Loaded from Paddle's CDN (Paddle requires this), only on pages with prices, after the page is idle | only where needed |
| Plausible script | cookieless analytics, about 1 KB | yes, tiny |
| dev only: `@axe-core/playwright`, `@lhci/cli`, `linkinator` | Phase 4 quality checks (Playwright and Chromium are already installed) | no |

No UI framework (no React, no Tailwind). The few interactive parts (price toggle, copy button, FAQ, theme-aware video)
are small vanilla TypeScript scripts. Expected home-page JavaScript: under 10 KB, far below the 100 KB limit.

---

## 4. Home page wireframe (desktop; on mobile everything stacks in this order)

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [logo] {{PRODUCT}}     Features  Pricing  Privacy  Docs     Account [Download]│
├───────────────────────────────────────────────────────────────────────────┤
│ [Founding Member banner: "$24 for your first year · 37 seats left" →]  (flag)│
├───────────────────────────────────────────────────────────────────────────┤
│ HERO                                       │  ┌──────────────────────────┐ │
│ Typo-free English in every Windows app.    │  │ Teams-style window frame │ │
│ Privately.                                 │  │ demo video slot          │ │
│                                            │  │ (poster + captions,      │ │
│ {{PRODUCT}} fixes slips as you type, ...   │  │  1600×1000, loop, muted) │ │
│                                            │  └──────────────────────────┘ │
│ [Download free for Windows]  [▶ Watch the 30-second demo]                  │
│  14-day Pro trial · no card                                                │
│ Windows 10 & 11 · Works offline · Signed app · Also on Microsoft Store(flag)│
│                                                                            │
│ motif:  "Thnaks, I'll send it ovre today"  →  "Thanks, I'll send it over today" ✓│
├───────────────────────────────────────────────────────────────────────────┤
│ NUMBERS   177 ms │ 92.9% │ 1 in 1,300 │ 0 bytes        How we measure →    │
│           clean-up  slips fixed  wrong changes  typing sent                │
├───────────────────────────────────────────────────────────────────────────┤
│ WORKS EVERYWHERE YOU TYPE · "Tested in"                                    │
│ [Outlook] [Teams] [Word] [Slack] [WhatsApp] [Edge] [Chrome] [Notepad] ...  │
│ (names with generic icons; no partnership implied)                         │
├───────────────────────────────────────────────────────────────────────────┤
│ THREE FEATURES (alternating text / media slot)                             │
│ 1 Instant fixes                 text ......  [clip slot 800×500]           │
│ 2 Sentence clean-up on pause    [clip slot]  ...... text                   │
│ 3 Tab to finish                 text ......  [clip slot]                   │
├───────────────────────────────────────────────────────────────────────────┤
│ FIXES MISTAKES, NOT YOUR VOICE                                             │
│ No rewrites │ Keeps your spelling (colour stays colour) │ Undo that learns │
├───────────────────────────────────────────────────────────────────────────┤
│ PRIVACY  [keyboard] → [AI on your PC] → [your app]      [cloud ✕]          │
│ What goes online?  │ Is my text stored?  │ What about passwords?           │
│ Read how local AI works →                                                  │
├───────────────────────────────────────────────────────────────────────────┤
│ BAND: English isn't your first language? {{PRODUCT}} is built for you.     │
│ body copy ...                                     [Read more →]            │
├───────────────────────────────────────────────────────────────────────────┤
│ COMPARISON TEASER (scrolls sideways inside its box on phones)              │
│               {{PRODUCT}}  Grammarly  LanguageTool  Windows suggestions    │
│ All Windows apps   ✓  ...                                                  │
│ ... 6 rows ...  price per year                    See full comparisons →   │
├───────────────────────────────────────────────────────────────────────────┤
│ TESTIMONIALS (hidden while the content file is empty)                      │
├───────────────────────────────────────────────────────────────────────────┤
│ PRICING TEASER  About $3 a month, billed yearly. Basic is free forever. [See pricing]│
├───────────────────────────────────────────────────────────────────────────┤
│ FAQ (10 items, native <details>, FAQPage structured data)                  │
├───────────────────────────────────────────────────────────────────────────┤
│ FINAL CTA   Try it free for 14 days. [Download free for Windows]           │
├───────────────────────────────────────────────────────────────────────────┤
│ FOOTER  Product │ Help (Docs, Changelog) │ Compare │ Legal │ Contact       │
│ Made by Grant Rogers, an independent developer · © publisher               │
└───────────────────────────────────────────────────────────────────────────┘
```

On phones the main button becomes "Email me the download link" (a `mailto:` or the form URL from config), with
"Get it on your PC" as the label of a link that explains the Windows requirement.

---

## 5. Paddle notes

- Paddle Billing with Paddle.js v2: `Paddle.Environment.set('sandbox')` when `PUBLIC_PADDLE_ENV=sandbox`; the client
  token and price IDs come from env/config for each environment.
- Local prices: `Paddle.PricePreview` for the three prices on page load (idle). USD from config shows first, so nothing
  jumps or breaks if Paddle is blocked. "Save 40%" is worked out from the previewed prices, so it stays true in every
  currency.
- Founding Member: best done as a Paddle discount (first billing period only, with a usage limit = seats) applied with
  `discountId` at checkout. The seats-left number comes from config, as the brief says.
- Checkout success → `/thanks` (`successUrl`), and Plausible `Checkout Completed` from Paddle's `checkout.completed` event.
- Paddle reviews the website before approving a live account. It checks for pricing, terms, privacy and refund
  pages, so the legal text is on the critical path for going live.

---

## 6. What I need from you

| Item | Needed by | Notes |
|---|---|---|
| Design direction (A, B or C) | Phase 1 | |
| Product name, tagline, domain | before launch | placeholders work until then; renaming is one line |
| Support email, publisher (legal) name | before launch | publisher name should match the code-signing certificate |
| Paddle sandbox: client token, Pro Monthly + Pro Annual price IDs | Phase 2 | plus the Founding Member discount ID if you want to test it |
| Paddle live: client token, price IDs, customer portal URL | before launch | |
| Plausible site set up for the domain | before launch | |
| Cloudflare Pages project (or I give you the click-through steps) | Phase 3/launch | |
| Installer URL, version, SHA-256, size; Store ID; winget ID | Phase 2 (placeholders OK) | |
| Demo video (30 s, 1600×1000, muted loop, + captions), 3 feature clips (800×500), SmartScreen screenshot | when ready | slots are labelled with sizes |
| Logo files (SVG + PNG), your photo for /about (optional) | Phase 3 | |
| About story: who you are, why you built it | Phase 3 | I'll draft from the brief with clear gaps |
| Network connections list for /privacy | Phase 3 | I can draft it from the app's code for you to check |
| Legal text: privacy policy, EULA, terms, cookies, third-party notices | before Paddle live review | placeholders until then |
| "Email me the link" form URL (optional) | Phase 1 | otherwise a `mailto:` |

---

## Decisions

| Date | Decision |
|---|---|
| 30 Nov 2026 | Design direction **A, Quiet utility**. |
| 30 Nov 2026 | System requirements come from the app's code (below), stated as "Windows 10 or 11", "fastest with NVIDIA", "CPU mode elsewhere". |
| 30 Nov 2026 | Features not yet in the app (trial, Basic/Pro, 3 PCs, English-mode shortcut, signed installer, opt-in telemetry, Store, winget) are written as described in the brief, and listed under "Check before launch" in the README. |
| 30 Nov 2026 | The site doesn't name where updates come from. It says the app gets regular updates without the user doing anything, and that no update reads or sends typing. |
| 30 Nov 2026 | Real app screenshots (light and dark) from the app repo's `docs/images` are used until final ones arrive. |
| 30 Nov 2026 | No INNERGY branding anywhere on this site. |
| 30 Nov 2026 | Phase 2 built with placeholder Paddle IDs; checkout wiring tested against a fake Paddle.js (`npm run test:checkout`). |
| 30 Nov 2026 | Pricing: three cards; the Monthly/Yearly switch highlights the chosen Pro card, and on phones shows only that one beside Basic. |
| 30 Nov 2026 | Help pages, blog posts, changelog and legal pages are plain Markdown (`.md`, MDX also accepted) so tokens like `{product}` work inside them. |
| 30 Nov 2026 | Marketing pages are YAML-driven (one template, `ContentPage.astro`), so translating a page means translating one file. |
| 30 Nov 2026 | Editor notes (`CHECK`/`VERIFY` comments) show in previews and are stripped from the live build. |
| 30 Nov 2026 | Typing-motif swaps are instant (no fade), so no animation frame fails contrast. CSS is inlined. |
| 30 Nov 2026 | Pinned: Astro 7.4.12, @astrojs/mdx 8.1.6, @astrojs/sitemap 3.7.6, @astrojs/rss 4.0.19, @astrojs/markdown-remark 7.3.9, TypeScript 6.0.3; dev: satori 0.63.2, @resvg/resvg-js 2.6.2, pagefind 1.6.0. |

### What the app's code says about requirements (checked 30 Nov 2026)

- **Windows 10:** the app is .NET 10 (`net10.0-windows`) and its manifest declares Windows 10/11 support. Nothing in
  the code needs Windows 11; the Mica window backdrop just falls back to a plain one on Windows 10. It has only been
  tested on Windows 11.
- **Graphics card:** the app downloads only two llama.cpp builds, **CUDA 13** (NVIDIA) and **CPU**
  (`scripts/manifest.json`). It tries CUDA first and falls back to the CPU build if that won't start
  (`LlamaServerHost.cs`). So an AMD or Intel graphics card is not used: those PCs run in CPU mode. CUDA 13 needs a
  Turing-or-newer NVIDIA card (GeForce GTX 16 / RTX 20 series and up) and a recent driver.
- **Memory:** the model uses about 4.5 GB of graphics memory and about 4 GB of ordinary memory while loaded (app README).
  The site says "6 GB of graphics memory or more" as a safe recommendation.
- **Disk:** about 8 GB free; the first-run download is about 5.5 GB.
