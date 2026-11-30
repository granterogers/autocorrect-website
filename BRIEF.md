# Product website — brief for Claude Code

Start Claude Code in a new, empty folder (this will become a new private repo, separate from the app). Save this file there as `BRIEF.md` and tell Claude Code: "Read BRIEF.md and start Phase 0."

---

## Your role and the goal

Build the marketing and sales website for my Windows app, currently called Global Autocorrect, which will be renamed before launch. The app is a tray utility that fixes English typing slips as you type, tidies each sentence when you pause, and finishes words with Tab. It works in every Windows app (Outlook, Teams, Slack, Word, WhatsApp desktop, browsers). The AI runs **on the user's own PC**: typed text is never sent anywhere.

The site must:

1. Explain the product in seconds, with a demo.
2. Win trust: privacy, an independent maker, a signed app, honest claims.
3. Get downloads: a 14-day Pro trial with no card needed, then a free Basic tier forever.
4. Sell subscriptions through Paddle.
5. Rank for searches like "Grammarly alternative for Windows", "offline grammar checker" and "autocorrect for Windows 11".

**Audience:** individuals who type a lot. A key group is **people whose first language isn't English**, who type English at work. They may not be confident readers of English, so the copy must be simple.

## Fixed decisions

### Name and copy
- **Name:** not final (candidates: Clarikey, KeyPolish, TypoZero). Put the name, tagline, domain, support email and publisher name in **one config file**. Nothing hard-coded; renaming must be a one-line change. Use `{{PRODUCT}}` in this brief to mean that value.
- **Language:** English only at launch, but build the routing and content structure so translated versions can be added later without restructuring (i18n-ready folders, `hreflang`-ready layout, no text inside components). The page for non-native speakers will be translated first.

### Pricing (all values in config, with price IDs from Paddle)
- **Basic:** free forever. Instant spelling fixes (teh→the), spacing and capitals tidy, personal dictionary, undo.
- **Pro Monthly:** $4.99. **Pro Annual:** $35.99 (about $3/month, "save 40%"), highlighted as the default. Pro adds AI sentence clean-up, Tab prediction, phrase learning, up to 3 PCs and continuous improvements.
- **Trial:** 14 days of full Pro with no card and no sign-up, starting when the app is first run. The app downloads free; payment happens later.
- **Founding Member:** a launch offer, capped at a set number of seats: $24 for the first year, then the normal annual price. Show it as a banner that can be switched on and off in config, with an optional seats-left counter fed from config.
- **Regional pricing:** Paddle sets local prices. Use **Paddle.js price previews** to show the visitor's local price and currency, falling back to USD.
- **Refunds:** 30-day money-back guarantee on the first purchase.

### Technology
- **Static site with Astro** (TypeScript, content in Markdown/MDX), deployed to **Cloudflare Pages**. Keep it portable to GitHub Pages in case I switch.
- **Checkout:** Paddle.js overlay checkout. Client token and price IDs come from environment/config; support both sandbox and live.
- **Analytics:** Plausible (cookieless), so no cookie banner is needed. No other trackers. Track a few events: download clicked, checkout opened, checkout completed (via Paddle's events), store badge clicked.
- No backend in this phase. The **Account** link goes to the Paddle customer portal URL from config. Licence and device management stay in the app.

### Quality bars
- Lighthouse 95+ on all four scores, mobile and desktop.
- WCAG 2.2 AA: contrast, keyboard navigation, visible focus, alt text, captions or transcripts for demo videos, and respect for `prefers-reduced-motion`.
- Light and dark themes following the system setting.
- Under 100 KB of JavaScript on the home page, excluding Paddle.js, which loads only when needed.
- Fonts self-hosted; images in modern formats with set width and height.

## Honest claims only

Use only these facts. Put each number in a content file with its source, so I can update it:

- 177 ms typical AI clean-up; 92.9% of slips fixed on unseen test messages; about 1 in 1,300 correct words changed wrongly. These are **the developer's own measurements on English typing slips**. Link them to a "How we measure" page, and **don't** present them as grammar help for English learners.
- 0 bytes of typed text sent anywhere. Network use is limited to downloading the AI model and updates, and checking the licence.
- Skips password fields, terminals, password managers, admin windows and other sensitive places automatically. Each app can be excluded.
- Keeps the user's voice: no synonym swaps or rephrasing, and it never changes British spellings to American or the other way round. Undo is one shortcut, and the app learns from undos.
- Works with any keyboard layout. It corrects **English only** and leaves other languages alone; an English-mode shortcut switches it on and off. (Example: a French speaker on an AZERTY keyboard typing English emails.)
- **Known limitation, stated honestly in the FAQ and on the non-native-speakers page:** it doesn't yet reliably add missing small words like "the" or "a".
- **System requirements** (in config; they may change):
  - Windows 10/11.
  - Best with a modern GPU. A slower CPU mode is available.
  - About 8 GB of free disk space; the AI model is a one-off download of several GB.

Never invent testimonials, user counts, ratings or press logos. Build the testimonial section to read from a content file, and hide it when the file is empty.

## Sitemap

```
/                             Home
/features                     Features in depth
/privacy                      How local AI works (technical, plain-English)
/for-non-native-speakers      ESL landing page (translate first later)
/pricing                      Pricing
/download                     Download + what happens next
/compare/grammarly
/compare/languagetool
/compare/lightkey
/compare/windows-text-suggestions
/how-we-measure               Method behind the accuracy numbers
/docs/...                     Help centre (MDX)
/changelog                    Release notes (MDX, one file per release)
/blog/...                     SEO articles (MDX)
/about                        The maker story
/press                        Press kit (logo, screenshots, short/long description)
/legal/privacy  /legal/eula  /legal/terms  /legal/refunds  /legal/cookies  /legal/third-party
/404
```

**Legal pages:** create the pages and layout with clear `TODO: legal text from Grant` placeholders. Don't write legal text yourself. The refunds page can state the 30-day guarantee from config.

## Page content

Write real draft copy for every section, not lorem ipsum. Use short sentences and common words, at about B1/B2 reading level. No idioms ("nail it", "game-changer"), no hype. Lead with the outcome, then explain how. Use British spelling, matching the app's default.

### Home
1. **Hero.**
   - Headline: "Typo-free English in every Windows app. Privately."
   - Subhead: "{{PRODUCT}} fixes slips as you type, tidies each sentence when you pause, and finishes your words with Tab, in Outlook, Teams, Word, WhatsApp and your browser. The AI runs on your own PC. Your typing never leaves it."
   - Primary button: "Download free for Windows", with a small line underneath: "14-day Pro trial · no card".
   - Secondary button: "Watch the 30-second demo".
   - Trust strip: "Windows 10 & 11 · Works offline · Signed app · Also on Microsoft Store" (Store item shown only when a config flag is on).
   - Visual: a looping, muted demo video of a Teams message being fixed live, then Tab finishing a phrase. Use a placeholder slot with poster image and captions until I supply the video.
   - Make the headline A/B-ready by keeping the alternatives in config:
     - "Write English with confidence, everywhere you type."
     - "Autocorrect for your whole PC, powered by AI that never leaves it."
2. **Numbers bar:** the measured facts above, linking to /how-we-measure.
3. **"Works everywhere you type":** app icon grid labelled "Tested in", with no implied partnership. Use generic icons or names if logo use is unclear.
4. **Three features,** each with a short GIF/video slot:
   - Instant fixes
   - Sentence clean-up when you pause
   - Tab to finish
5. **"Fixes mistakes, not your voice":** no rewrites, keeps your spelling, one-key undo that learns.
6. **Privacy block:** a simple diagram (keyboard → AI on your PC → your app, cloud crossed out). Add three short Q&As:
   - What goes online? Only the model download, updates and the licence check.
   - Is my text stored? No.
   - What about passwords? Password fields are skipped automatically.
7. **Non-native speakers band:** "English isn't your first language? {{PRODUCT}} is built for you." Body: "Stop rereading every email before you send it. It quietly fixes spelling, capitals, apostrophes and typing slips in every app, so people read your ideas, not your typos. Keep your own keyboard. It only corrects English and leaves your language alone." Link to the dedicated page.
8. **Comparison teaser:** a small table against Grammarly, LanguageTool and Windows text suggestions. Rows: works in all Windows apps, AI runs on your PC, fixes automatically, Tab prediction, keeps your voice, price per year. Link to the full comparison pages.
9. **Testimonials:** from a content file; hidden when empty.
10. **Pricing teaser:** "About $3 a month, billed yearly. Basic is free forever." Link to /pricing.
11. **FAQ (8–10 items, also on /pricing):**
    - System requirements and GPU
    - Does it work offline?
    - What data leaves my PC?
    - Basic vs Pro
    - How many PCs?
    - Refunds and cancelling
    - Can I use it with Grammarly or Windows suggestions?
    - Why does antivirus/Windows warn me?
    - Which languages?
    - What happens when the trial ends?

    Add FAQ structured data.
12. **Final call to action and footer.** Footer: product links, docs, changelog, legal, contact, "Made by Grant Rogers, an independent developer".

### /pricing
- Three cards: Basic / Pro Monthly / Pro Annual. Annual is highlighted, and there's a monthly/annual toggle.
- Show local currency through Paddle price previews. The Founding Member banner appears when switched on.
- A feature comparison table, the 30-day refund guarantee, the full FAQ, and a "Need help choosing?" line linking to the free download (try Pro for 14 days first).
- Buttons open Paddle overlay checkout.
- After a successful checkout, go to `/thanks`: the licence key arrives by email, then three steps to activate in the app.

### /download
- A large button for the signed installer (URL in config, pointing to the latest stable release on my CDN). Microsoft Store badge and a `winget install` snippet with a copy button, both switchable in config.
- **"What happens next" in 3 steps:**
  1. Install, with no admin rights needed.
  2. The app checks your PC and downloads the AI model once (show the size from config). Basic fixes work while it downloads.
  3. Type anywhere; press Tab to finish words.
- System requirements table.
- **SmartScreen section:** an honest explanation with a screenshot slot, saying that new apps can show "Windows protected your PC" and how to continue safely. Hide it with a config flag once the certificate has built up reputation.
- Checksum and version shown, from config or a JSON file the release pipeline can update.

### /for-non-native-speakers
- **Headline:** "Your English, without the second-guessing."
- **Who it's for:** people writing work email, chat and documents in their second language.
- **What it fixes:** typing slips, spelling, capitals, apostrophes, spacing, with before/after examples in a work-chat style.
- **How it handles your language:** any keyboard; it corrects English only; the English-mode shortcut; it stays silent when unsure.
- **Privacy for work text.**
- **Fair price in every country:** regional pricing.
- **Honest limits:** it doesn't yet reliably add missing words like "the".
- Write all copy at the simplest level on the site.

### /features, /privacy, /how-we-measure
- **/features:** each feature in depth with media slots, the shortcuts list, per-app control, the personal dictionary and undo, battery and performance notes, and the English-mode shortcut.
- **/privacy:** a plain-English technical explainer.
  - The AI model runs locally, on the user's own PC.
  - No typed text is logged or stored.
  - List every network connection the app makes, from a content file I'll fill in.
  - Telemetry and crash reports are opt-in only.
  - How to check this yourself with a firewall.
- **/how-we-measure:** the test set and method in simple terms (unseen messages, what counts as a fix and a false change). State that the numbers come from typing slips, not learner grammar.

### /compare pages (four)
- Use one shared template filled from a data file per competitor: their prices, a "checked on" date and source links.
- **Sections:**
  - summary
  - feature table
  - "When {{PRODUCT}} is the better choice"
  - "When {{competitor}} is the better choice"
  - price per year
  - FAQ
- Be factual and fair, and give each competitor its real strengths: Grammarly's tone rewrites, plagiarism check, and Mac and mobile apps; LanguageTool's 30+ languages; Lightkey's long predictions and 80+ languages. No disparaging claims.
- Seed the data with these figures, all marked **"verify before publishing"**:
  - **Grammarly Pro:** $12/month billed yearly, or $30 monthly; cloud.
  - **LanguageTool Premium:** from about $4.99/month on long plans, about $24.90 monthly; cloud.
  - **Lightkey Pro:** $49.95/year; on-device prediction, no AI grammar.
  - **Windows text suggestions:** free; single words; off by default.

### /docs, /changelog, /blog, /about, /press
- **/docs:** MDX help centre with sidebar navigation and search (Pagefind, built at compile time). Seed these pages with draft content:
  - Installing
  - First run and the model download
  - GPU vs CPU mode
  - The English-mode shortcut
  - Excluding an app
  - Undo and your dictionary
  - Shortcuts
  - Working offline and the licence grace period (30 days)
  - Moving to a new PC (3 PCs per licence)
  - Antivirus and SmartScreen warnings
  - Cancelling and refunds
  - Uninstalling
- **/changelog:** one MDX file per release, newest first, with an RSS feed. Leave a simple format the app's release pipeline could write to later.
- **/blog:** MDX with tags, RSS and article structured data. Write **3 starter articles as drafts** (marked `draft: true`):
  1. "How to turn on Windows 11 text suggestions — and what they can't do"
  2. "Is Grammarly safe for confidential work? What happens to your text"
  3. "The most common English email mistakes — and how to stop making them"
- **/about:** a short maker story with placeholders: who Grant is, why he built it, independent and UK-based, contact.
- **/press:** downloadable logo and screenshot files (placeholders), short and long descriptions, fact sheet from config.

## Design direction

- **Calm, trustworthy, clear.** Think quality indie Windows utility, not a hyped AI start-up. Avoid purple-gradient "AI" clichés, glowing orbs, fake 3D. Generous white space, one accent colour, real Windows 11 screenshots in clean frames.
- **Type:** one readable sans-serif for body text (large base size, about 18px). Optionally a distinct heading face.
- **Visual hook:** a "before/after" text motif. A typed line with a slip quietly corrects itself, CSS-only and respecting reduced motion. Use it in the hero and section dividers.
- Mobile-first. Many visitors will arrive on phones from Reddit or LinkedIn even though the product is for Windows. On mobile, change the download button to "Email me the download link" (a `mailto:` or a config-driven form URL; no backend) or "Get it on your PC".
- Read the `frontend-design` guidance if you have it, and propose 2–3 short design directions in Phase 0 before building.

## SEO and sharing

- Unique title and description for every page, set from front-matter.
- `SoftwareApplication` structured data with offers (prices from config) and operating system; `FAQPage`; `Article` for blog posts; `BreadcrumbList`.
- Sitemap, `robots.txt`, canonical URLs, RSS.
- Open Graph and Twitter images generated at build time for each page: product name plus page title, on brand.
- Target phrases, used naturally in headings and copy, never stuffed:
  - autocorrect for Windows 11
  - system-wide spell check Windows
  - Grammarly alternative for Windows
  - offline / private grammar checker
  - local AI grammar checker
  - predictive text Windows physical keyboard
  - English grammar checker for non-native speakers

## Config and content structure

- `src/config/site.ts` holds:
  - name, tagline, domain, emails, publisher
  - prices and Paddle price IDs (sandbox and live)
  - the Paddle client token from environment
  - feature flags (Founding Member, Store badge, winget, SmartScreen notice, testimonials)
  - download URL, version and size
  - system requirements
  - accuracy numbers with sources
- Content collections for docs, blog, changelog, compare data, testimonials and FAQ.
- Write a `README.md` that tells me how to:
  - run the site locally
  - change the name or prices
  - switch Paddle between sandbox and live
  - add a changelog entry, blog post or comparison
  - deploy to Cloudflare Pages

## Out of scope

- Writing legal text: privacy policy, EULA, terms. Leave placeholders.
- Any backend: licence management, accounts, magic links, email capture beyond a link or form URL.
- Translations (but stay i18n-ready).
- Producing the demo video and screenshots (leave labelled slots with the size needed).

## How to work

1. **Phase 0 — plan, then stop and report:**
   - the proposed design directions
   - file and folder structure
   - libraries (keep them few)
   - a wireframe of the home page in text
   - the list of things you need from me: name, domain, Paddle IDs, media, legal text
2. **Phase 1:** project setup, config, layout, theme, home page. Show me the local URL.
3. **Phase 2:** pricing with Paddle sandbox checkout working end to end, plus /download and /thanks.
4. **Phase 3:** the remaining pages, docs, blog drafts, compare template, SEO, OG images.
5. **Phase 4:** quality pass.
   - Lighthouse and axe accessibility reports.
   - Link check.
   - Check every page at 360px, 768px and 1440px, light and dark, and fix what you find.
   - Summarise remaining TODOs: every placeholder that needs my input, in one list.

After each phase, commit and give me a few lines on what changed and what to look at. Ask when a choice affects how the product is presented (claims, pricing display, tone) rather than guessing.
