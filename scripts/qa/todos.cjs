// Lists every placeholder that still needs Grant's input, grouped by file: TODO(Grant), CHECK/VERIFY notes,
// unverified competitor data, placeholder Paddle IDs, example.com addresses and empty media slots.
//   node scripts/qa/todos.cjs            -> prints the list (Markdown)
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '../..');
const patterns = [
  [/TODO\(Grant\):?\s*(.*)/, (m) => m[1] || 'TODO'],
  [/<!--\s*(CHECK|VERIFY):?\s*([\s\S]*?)\s*-->/, (m) => `${m[1]}: ${m[2]}`],
  [/TODO: legal text from Grant/, () => 'Legal text'],
  [/^verified:\s*false/, () => 'Competitor facts not verified (set verified: true and checkedOn)'],
  [/host:\s*"TODO"/, () => 'Network host to fill in'],
  [/pri_TODO_\w+/, (m) => `Paddle price ID placeholder (${m[0]})`],
  [/\[TODO\(Grant\):\s*([^\]]*)\]/, (m) => m[1]],
  [/todo:\s*"([^"]+)"/, (m) => m[1]],
  [/"TODO[^"]*"/, (m) => `Placeholder ${m[0]}`],
];
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!['node_modules', 'dist', '.git', 'qa-reports', 'previews', '.astro', 'qa', 'lib'].includes(e.name)) walk(p); }
    else if (/\.(ts|astro|md|mdx|yaml|json)$/.test(e.name) && !/package(-lock)?\.json$/.test(e.name)) files.push(p);
  }
})(path.join(ROOT, 'src'));

const out = {};
for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  const text = lines.join('\n');
  const seen = new Set();
  // Multi-line HTML comments first.
  for (const m of text.matchAll(/<!--\s*(CHECK|VERIFY):?\s*([\s\S]*?)\s*-->/g)) {
    const line = text.slice(0, m.index).split('\n').length;
    seen.add(line);
    (out[f] ??= []).push(`line ${line}: ${m[1]}: ${m[2].replace(/\s+/g, ' ')}`);
  }
  lines.forEach((l, i) => {
    if (seen.has(i + 1)) return;
    for (const [re, label] of patterns) {
      const m = re.exec(l.trim());
      if (m) { (out[f] ??= []).push(`line ${i + 1}: ${label(m).trim()}`); break; }
    }
    if (/example\.com/.test(l) && !/TODO/.test(l) && !/^\s*(\/\/|#)/.test(l)) (out[f] ??= []).push(`line ${i + 1}: example.com address to replace`);
  });
}
let total = 0;
for (const [f, items] of Object.entries(out)) {
  console.log(`\n**${path.relative(ROOT, f)}**`);
  for (const i of items) { console.log(`- ${i}`); total++; }
}
console.log(`\n${total} items`);
