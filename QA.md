# Quality report (Phase 4)

Checked on 30 November 2026, on the build that will ship (`PUBLIC_SHOW_TODOS=false`), and checked again after the demo video and feature clip were added (all results below still hold; the home page is now about 745 KB, with the largest paint at 0.9 s on mobile). Re-run any check with the
commands at the end.

## Results

| Check | Result |
|---|---|
| Lighthouse, 16 main pages × mobile and desktop | **100 / 100 / 100 / 100** (performance, accessibility, best practices, SEO) on every page, except `/thanks` SEO 69, which is on purpose: it's hidden from search engines. |
| axe-core, WCAG 2.2 A + AA, all 35 live pages × 360 / 768 / 1440 px × light and dark | **0 violations** (210 page checks) |
| Blog drafts (3 articles, index, tags) × 360 / 1440 px × light and dark | **0 violations** |
| Reduced motion: axe on the pages with the typing motif | **0 violations**; no animations run |
| Sideways scrolling at 360 / 768 / 1440 px | **None** on any page |
| Keyboard: every tab stop on the home page, light and dark | **44 tab stops, all with a visible focus ring** |
| Script errors in the browser | **None** |
| Links | **0 broken** internal links (92); **0 broken** external links (213 on live pages, 128 in the blog drafts) |
| Titles and descriptions | Unique on every page; one `<h1>` per page; canonical URL on every page |
| JavaScript on the home page | About 1.6 KB (limit 100 KB). Paddle.js loads only on `/pricing`. |

## What the pass fixed

- **Contrast during the typing animation.** Lighthouse caught the slip word mid-fade. Every swap is now instant, and
  the faint Tab suggestion and the reduced-motion "struck-through" slip use the muted text colour at full strength.
- **Checksum on phones.** It scrolled sideways inside a box that keyboard users couldn't reach. Long values now wrap.
- **Images.** The logo is served at 2× for high-density screens; screenshots use width-based `srcset` + `sizes`,
  so phones download the small file.
- **CSS** is inlined (it's small), so nothing blocks the first paint.
- **Search snippets.** Four titles were too long and four descriptions too short; all are now within limits.
- **Lightkey link.** Its old pricing URL returned 404; the comparison now links to its current Pro page.

## Run the checks again

```
npm run build && npm run preview      # in one terminal (add PUBLIC_SHOW_TODOS=false to check the live version)
npm run qa:pages                      # axe + layout + keyboard + reduced motion, every page (add -- --screens for screenshots)
npm run qa:links                      # internal and external links
npm run qa:lighthouse                 # Lighthouse, 16 pages × mobile and desktop -> qa-reports/lighthouse/summary.md
npm run qa:todos                      # every placeholder still in the files
npm run test:checkout                 # pricing checkout against a fake Paddle.js
```

Reports go to `qa-reports/` (not committed).

---

## Everything that needs your input

The same list, file by file, comes from `npm run qa:todos`. Items marked ★ block launch.

### Name, domain, contact
- ★ Product name, tagline and domain: `src/config/site.ts` → `product`.
- ★ Support and press email: `site.ts` → `emails`.
- ★ Publisher legal name (must match the code-signing certificate and the Paddle account): `site.ts` → `publisher`.

### Paddle and analytics
- ★ Sandbox client token (`.env`) and sandbox price IDs for Pro Monthly and Pro Annual (`site.ts` → `pricing`).
- ★ Live client token and live price IDs.
- Founding Member discount ID (sandbox and live) and, if you want the counter, `seatsLeft`.
- ★ Customer portal URL (the "Account" link): `site.ts` → `paddle.customerPortalUrl`.
- ★ Plausible: register the domain and set `PUBLIC_PLAUSIBLE_DOMAIN`.

### Download and release
- ★ Installer URL, version, date and SHA-256: `src/config/release.json` (the release pipeline can write it).
- Microsoft Store URL and winget ID, then switch on `flags.storeBadge` / `flags.winget`.
- `flags.signedApp` stays on only once the installer is signed.

### Media
- Done: hero demo video (`public/media/demo.*`, with captions, poster and transcript) and the "Instant fixes" clip
  (`public/media/clip-instant.*`, with captions and a text alternative), both recorded from the real app on
  30 November 2026.
- SmartScreen screenshots (800×600, the message as it first appears and after "More info"): waiting for the signed
  installer. The `/download` slot stays a placeholder until then.
- Your photo for `/about` (optional, at least 600×600). Logo files are done: run `npm run brand` again after renaming.

### Words only you can write
- ★ Legal text for all six `/legal/*` pages (privacy, EULA, terms, refunds, cookies, third-party notices).
- `/about`: who you are and why you built it (two bracketed gaps in `src/content/pages/en/about.yaml`).
- `/privacy`: the host for each connection, and a check of every line, in `src/content/network/en.yaml`. The
  licence-check line ("your licence key and an anonymous ID for this PC") is a guess at the future licence system.

### Facts to check before publishing
- ★ Competitor data in the four `src/content/compare/*.yaml` files: prices, features and sources. Then set
  `verified: true` and `checkedOn`.
- Blog drafts: 11 `VERIFY` notes (Windows 11 settings labels, Grammarly's company name and Block List, Outlook and
  Gmail settings). They show as yellow notes in `npm run dev`.

### Depends on the app release the site launches with
These are described as the brief asked, but aren't in the app yet. Each has a `CHECK` note in the help pages.
- ★ 14-day Pro trial with no card, then Basic free forever; the Basic/Pro split.
- ★ Licence key by email, Settings › Licence, Activate / Deactivate, 3 PCs per licence, 30-day offline grace.
- ★ English-mode shortcut: its real default (placeholder Ctrl+Alt+E in `site.ts` → `shortcuts.englishMode`), what it
  switches off, and how the app shows it.
- ★ Signed installer that needs no admin rights. The current install script may ask once to install the Visual C++
  runtime, and `/docs/installing` says so.
- An uninstaller with an "Installed apps" entry, and what it removes.
- Crash reports and usage statistics as opt-in settings.
- Instant fixes working while the first model download runs.
- Hero subhead names Outlook, Teams and WhatsApp; the app's tested list doesn't include them yet. Mark apps as tested in
  `src/content/apps/tested.yaml` as they pass.
- Measured numbers in `site.ts` → `facts` still match the latest holdout run.

### When you go live
- Set `SITE_URL` to the real domain and `PUBLIC_SHOW_TODOS=false` on Cloudflare Pages.
- Publish blog posts by setting `draft: false` once their notes are checked.
