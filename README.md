# Product website

The marketing and sales site for the Windows app (working name: Global Autocorrect). Static Astro site, deployed to
Cloudflare Pages. The spec is `BRIEF.md`; the plan and decisions are in `PLAN.md`.

## Run it on your PC

You need Node.js 22.23 or newer.

```
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # the finished site, in dist/
npm run preview    # serves dist/ at http://localhost:4321
npm run check      # type and content checks
```

## Change the name, prices or anything else about the product

Everything lives in **`src/config/site.ts`**:

| To change | Edit |
|---|---|
| Product name (whole site) | `product.name` |
| Tagline, domain, support email, publisher | `product`, `emails`, `publisher` |
| Prices, trial length, refund days, number of PCs | `pricing` |
| Founding Member offer on/off | `flags.foundingMember`; places left: `pricing.founding.seatsLeft` |
| Store badge, winget, SmartScreen notice, "Signed app" | `flags` |
| System requirements | `requirements` |
| Measured numbers (and their sources) | `facts` |
| Installer link, version, checksum, model size | `src/config/release.json` (the release pipeline can overwrite this file) |

Words never mention the name or a price directly. They use tokens such as `{product}`, `{annualPrice}`,
`{trialDays}` and `{maxPcs}` (full list in `src/lib/fill.ts`), so a change in `site.ts` reaches every page.

## Change the words

- Page copy: `src/content/pages/en/<page>.yaml`. `**bold**` and `[links](/path)` work inside it.
- FAQ: `src/content/faq/en.yaml`. Each item's `tags` choose the pages it appears on.
- Buttons, menus and labels: `src/i18n/ui/en.ts`.
- "Tested in" apps: `src/content/apps/tested.yaml`. Only `status: tested` shows on the live site.
- Testimonials: `src/content/testimonials/en.yaml`. Real quotes only; the section is hidden while the list is empty.
- Competitors: one file each in `src/content/compare/`, with prices, a "checked on" date and sources.
- Home headline A/B alternatives: `hero.headlineAlternatives` in `home.yaml`.

## Paddle: sandbox and live

Set these environment variables (locally in `.env`, copied from `.env.example`; on Cloudflare under
**Settings › Environment variables**):

```
PUBLIC_PADDLE_ENV=sandbox            # or live
PUBLIC_PADDLE_CLIENT_TOKEN_SANDBOX=test_...
PUBLIC_PADDLE_CLIENT_TOKEN_LIVE=live_...
```

Price IDs for both environments are in `site.ts` under `pricing.monthly.paddlePriceId` and
`pricing.annual.paddlePriceId`. Switching to live is one variable: `PUBLIC_PADDLE_ENV=live`, then redeploy.
(Checkout arrives in Phase 2.)

## Placeholders

While `PUBLIC_SHOW_TODOS` is not `false`, yellow **TODO** notes mark every placeholder: media slots, unverified
competitor data, untested apps. Set `PUBLIC_SHOW_TODOS=false` for the live site.

## Deploy to Cloudflare Pages

1. In Cloudflare: **Workers & Pages › Create › Pages › Connect to Git**, and choose this repository.
2. Build command `npm run build`, output directory `dist`.
3. Environment variables: `SITE_URL` (e.g. `https://www.yourdomain.com`), the Paddle ones above,
   `PUBLIC_PLAUSIBLE_DOMAIN`, and `PUBLIC_SHOW_TODOS=false` for production.
4. Add your domain under **Custom domains**.

Every push then builds and deploys; other branches get preview URLs.

**GitHub Pages instead:** the output is plain static files. Set `SITE_URL=https://<user>.github.io` and
`BASE_PATH=/<repo>` and publish `dist/`.

## Adding a changelog entry, blog post or comparison

Arrives in Phase 3; instructions will be added here.

## Check before launch

Claims the site makes that depend on the app release it launches with. Each one must be true on launch day:

- [ ] "Signed app" (trust strip, FAQ). Turn off `flags.signedApp` if the installer isn't signed yet.
- [ ] 14-day Pro trial with no card, then Basic free forever, and the Basic/Pro feature split.
- [ ] Up to 3 PCs per licence; 30-day offline grace period.
- [ ] English-mode shortcut (FAQ "Which languages").
- [ ] Crash reports and usage statistics are opt-in (FAQ "What data leaves my PC").
- [ ] Installer needs no admin rights.
- [ ] Windows 10: the app targets Windows 10 and 11 but has only been tested on 11.
- [ ] Hero subhead names Outlook, Teams and WhatsApp; the app's "Apps tested" list doesn't include them yet.
- [ ] "If an app corrects a word itself, it stays out of the way" (FAQ): tested with Word, Outlook and Notepad, not with Grammarly.
- [ ] Competitor figures in `src/content/compare/` checked, `verified: true`, `checkedOn` set.
- [ ] Measured numbers in `site.ts` still match the latest holdout run.
