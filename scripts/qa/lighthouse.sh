#!/usr/bin/env bash
# Lighthouse on the main pages, mobile and desktop. Needs the built site served at $BASE (npm run build && npm run preview).
# Usage: bash scripts/qa/lighthouse.sh [base-url]. Reports: qa-reports/lighthouse/*.json and summary.md
set -u
BASE="${1:-http://127.0.0.1:4321}"
OUT=qa-reports/lighthouse
mkdir -p "$OUT"
: "${CHROME_PATH:=$(node -e "console.log(require('playwright').chromium.executablePath())" 2>/dev/null)}"
export CHROME_PATH
PAGES="/ /pricing/ /download/ /features/ /privacy/ /for-non-native-speakers/ /how-we-measure/ /compare/grammarly/ /docs/ /docs/installing/ /blog/ /changelog/ /about/ /press/ /legal/refunds/ /thanks/"
for p in $PAGES; do
  name=$(echo "$p" | sed 's#^/##; s#/$##; s#/#-#g'); [ -z "$name" ] && name=home
  for mode in mobile desktop; do
    extra=""; [ "$mode" = desktop ] && extra="--preset=desktop"
    npx lighthouse "$BASE$p" $extra --chrome-flags="--headless=new --no-sandbox" --output=json \
      --output-path="$OUT/$name-$mode.json" --quiet >/dev/null 2>&1 || echo "failed: $p $mode"
  done
done
node -e '
const fs = require("fs"); const dir = process.argv[1];
const rows = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => {
  const d = JSON.parse(fs.readFileSync(dir + "/" + f)); const c = d.categories;
  const s = (k) => Math.round(c[k].score * 100);
  const low = Object.values(d.audits).filter((a) => a.score !== null && a.score < 0.9 && ["binary", "numeric", "metricSavings"].includes(a.scoreDisplayMode)).map((a) => a.id);
  return `| ${f.replace(".json", "")} | ${s("performance")} | ${s("accessibility")} | ${s("best-practices")} | ${s("seo")} | ${low.join(", ")} |`;
});
fs.writeFileSync(dir + "/summary.md", "| Page | Perf | A11y | Best | SEO | Audits under 90 |\n|---|---|---|---|---|---|\n" + rows.join("\n") + "\n");
console.log(fs.readFileSync(dir + "/summary.md", "utf8"));
' "$OUT"
