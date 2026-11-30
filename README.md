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

## Logo

The logo is drawn by hand as SVG in `brand/mark.svg`, with a simpler version for small sizes in
`brand/mark-small.svg` (no sparkle, bolder nib; used up to 32 px). `npm run brand` builds everything else from them:
the favicon, `src/assets/logo.png` (header, icons, social images), and the press-kit files in `public/press/`
(SVG and PNG marks, the logo with the name for light and dark backgrounds, and a Windows `app.ico`).
**Run `npm run brand` after renaming**, so the name in the logo files matches.

## Change the words

- Page copy: `src/content/pages/en/<page>.yaml`. `**bold**` and `[links](/path)` work inside it.
- FAQ: `src/content/faq/en.yaml`. Each item's `tags` choose the pages it appears on.
- Buttons, menus and labels: `src/i18n/ui/en.ts`.
- "Tested in" apps: `src/content/apps/tested.yaml`. Only `status: tested` shows on the live site.
- Testimonials: `src/content/testimonials/en.yaml`. Real quotes only; the section is hidden while the list is empty.
- Competitors: one file each in `src/content/compare/`, with prices, a "checked on" date and sources.
- Home headline A/B alternatives: `hero.headlineAlternatives` in `home.yaml`.

## Paddle: sandbox and live

The site uses Paddle Billing with Paddle.js v2 overlay checkout. Paddle.js loads only on `/pricing`, when the page is
idle or on the first click of a buy button.

**Settings.** Environment variables (locally in `.env`, copied from `.env.example`; on Cloudflare under
**Settings › Environment variables**):

```
PUBLIC_PADDLE_ENV=sandbox            # or live
PUBLIC_PADDLE_CLIENT_TOKEN_SANDBOX=test_...
PUBLIC_PADDLE_CLIENT_TOKEN_LIVE=live_...
```

Price IDs (`pri_...`) for both environments go in `src/config/site.ts` under `pricing.monthly.paddlePriceId` and
`pricing.annual.paddlePriceId`; the Founding Member discount ID (`dsc_...`) under `pricing.founding.paddleDiscountId`.
Switching to live is one variable, `PUBLIC_PADDLE_ENV=live`, then redeploy. While any ID is a placeholder, the buy
buttons show a short message instead of opening checkout.

**In Paddle (sandbox first, then live):**
1. **Catalog › Products:** one product, Pro, with two prices: $4.99 monthly and $35.99 yearly. Add local prices per
   currency if you want set amounts; otherwise Paddle converts.
2. **Developer tools › Authentication:** create a client-side token.
3. **Checkout › Checkout settings:** set the default payment link to `https://<your domain>/pricing` and approve the
   domain (live needs Paddle's website review: pricing, terms, privacy and refund pages must be up).
4. **Founding Member:** a discount of $11.99 off the yearly price ($35.99 → $24), for the first billing period only,
   with a usage limit equal to the number of places. Copy its ID into `site.ts`.
5. **Customer portal:** copy its URL into `paddle.customerPortalUrl` (the "Account" link).

**What happens:** visitors see USD from `site.ts` first; Paddle price previews then swap in their local currency, and
"Save 40%" is worked out from those local prices. A buy button opens the overlay; on success Paddle sends them to
`/thanks`. Plausible gets "Checkout Opened" and "Checkout Completed".

**Test it without Paddle:** `npm run test:checkout` builds a copy of the site with test IDs and drives the pricing page
against a fake Paddle.js: local prices, the three checkouts, the discount, the events, `/thanks`, and Paddle being
blocked. **Test it with Paddle:** set the sandbox token and IDs, run `npm run dev`, buy with Paddle's test card
`4242 4242 4242 4242` (any future date, any CVC), and check you land on `/thanks`.

## Release details on /download

`src/config/release.json` holds the installer URL, version, date, SHA-256 and sizes. The app's release pipeline can
overwrite this one file and trigger a deploy.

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

## Adding pages and posts

All Markdown below can use the same tokens as the rest of the site (`{product}`, `{trialDays}`, `{undoShortcut}`…).
Editor notes written as `<!-- CHECK: … -->`, `<!-- VERIFY: … -->` or `<!-- TODO: … -->` show as yellow TODO markers
in previews and are removed from the live site.

**Changelog entry.** Add `src/content/changelog/<version>.md`:

```
---
version: "1.4.0"
date: 2026-12-15
summary: "One sentence about this release."
---
### New
- …
### Better
- …
### Fixed
- …
```

Newest first is automatic, and `/changelog/rss.xml` updates itself. The app's release pipeline can write this file.

**Blog post.** Add `src/content/blog/en/<slug>.md` with `title`, `description`, `pubDate`, `tags` and `draft`.
Drafts (`draft: true`) show in `npm run dev` with a "Draft" label and never on the live site. Set `draft: false` to
publish. Tags get their own pages, and `/blog/rss.xml` and Article structured data are added for you.

**Help page.** Add `src/content/docs/en/<slug>.md` with `title`, `description`, `section` (Getting started, Using it,
Your licence, Fixing problems) and `order`. It joins the sidebar and the search index automatically.

**Comparison.** Add `src/content/compare/<slug>.yaml`, copying an existing one. It becomes `/compare/<slug>`. Set
`verified: true` and `checkedOn` once every line has been checked against the sources.

**Marketing pages** (`/features`, `/privacy`, `/for-non-native-speakers`, `/how-we-measure`, `/about`, `/press`) are
YAML files in `src/content/pages/en/`. Each lists `sections` with a `type`; the types are listed at the top of
`src/views/ContentPage.astro`.

**Legal pages:** `src/content/legal/en/*.md`.

## Search, social images and feeds

- Help-centre search is Pagefind. `npm run build` builds the index into `dist/pagefind/`; search only works on the
  built site (`npm run build`, then `npm run preview`), not in `npm run dev`.
- Every page gets a 1200×630 social image, made at build time (`src/pages/og/[...slug].png.ts`).
- Feeds: `/blog/rss.xml` and `/changelog/rss.xml`. Sitemap: `/sitemap-index.xml`.

## Quality checks

See `QA.md` for the latest results and the commands (`npm run qa:pages`, `qa:links`, `qa:lighthouse`, `qa:todos`).

## Check before launch

The full, grouped list of inputs needed is at the end of `QA.md`.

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
- [ ] `/thanks` step 2 says "Settings › Licence" and "Activate": match the app's real licence screen.
- [ ] `/download` SmartScreen steps: the publisher name shown by Windows matches `publisher.legalName`.
- [ ] Licence key email: Paddle (or the licence system) really sends the key by email after purchase.
- [ ] "No admin rights needed": the current install script may ask once to install the Microsoft Visual C++ runtime
      (said on `/docs/installing`). Make the signed installer avoid this, or adjust the copy.
- [ ] English-mode shortcut default (`shortcuts.englishMode` in `site.ts`, now Ctrl+Alt+E as a placeholder).
- [ ] `/privacy` connection list: fill in every `host` in `src/content/network/en.yaml` and check each line.
- [ ] `/about`: your story and an optional photo. `/press`: final logo files and the demo video.
- [ ] Legal text for all six `/legal/*` pages.
- [ ] Every `CHECK` / `VERIFY` note in the help pages and blog drafts (they show as TODO markers in a preview).
