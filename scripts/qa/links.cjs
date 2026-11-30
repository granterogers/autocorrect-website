// Link check of the built site (npm run build && npm run preview first).
//   node scripts/qa/links.cjs [base-url]
// Internal links, images and anchors: every one must work. External links are checked too, and listed separately,
// since some sites refuse automated checks.
const { LinkChecker } = require('linkinator');
const fs = require('node:fs');
const BASE = (process.argv[2] || 'http://127.0.0.1:4321').replace(/\/$/, '');

(async () => {
  const checker = new LinkChecker();
  const result = await checker.check({
    path: BASE + '/',
    recurse: true,
    concurrency: 8,
    timeout: 15000,
    retry: true,
    // example.com is the placeholder domain in canonical and social-image tags until the real domain is set.
    linksToSkip: ['^mailto:', '^data:', 'example\.com'],
  });
  const internal = result.links.filter((l) => l.url.startsWith(BASE));
  const external = result.links.filter((l) => !l.url.startsWith(BASE));
  const broken = internal.filter((l) => l.state === 'BROKEN');
  const extBroken = external.filter((l) => l.state === 'BROKEN');
  fs.mkdirSync('qa-reports', { recursive: true });
  fs.writeFileSync('qa-reports/links.json', JSON.stringify({ broken, extBroken, checked: result.links.length }, null, 2));
  console.log(`checked ${result.links.length} links (${internal.length} internal, ${external.length} external)`);
  console.log(`internal broken: ${broken.length}`);
  for (const l of broken) console.log(`  ${l.status} ${l.url}  (on ${l.parent})`);
  console.log(`external not reachable: ${extBroken.length}`);
  for (const l of extBroken) console.log(`  ${l.status} ${l.url}  (on ${l.parent})`);
  process.exit(broken.length ? 1 : 0);
})();
