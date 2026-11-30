// Builds every logo file from the two hand-drawn SVGs in this folder, plus a wordmark set in the site's typeface.
//   npm run brand        (run again after renaming: the wordmark reads the name from src/config/site.ts)
// Writes:
//   public/favicon.svg                       small mark, for browser tabs
//   src/assets/logo.png                      512 px mark, used by the site (header, icons, social images)
//   public/press/logo-mark.svg, -512.png, -1024.png
//   public/press/logo-wordmark-light.svg/.png, logo-wordmark-dark.svg/.png   (mark + name; PNG 1600 px wide)
//   public/press/app.ico                     16–256 px, small mark up to 32 px
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const read = (p) => fs.readFileSync(path.join(root, p));
const write = (p, data) => { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), data); console.log('wrote', p); };
const png = (svg, width) => new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();

const mark = read('brand/mark.svg').toString();
const small = read('brand/mark-small.svg').toString();
const name = /name:\s*'([^']+)'/.exec(read('src/config/site.ts').toString())[1];

// ---- mark -----------------------------------------------------------------------------------------------------------
write('public/favicon.svg', small);
write('src/assets/logo.png', png(mark, 512));
write('public/press/logo-mark.svg', mark);
write('public/press/logo-mark-512.png', png(mark, 512));
write('public/press/logo-mark-1024.png', png(mark, 1024));

// ---- ICO: PNG entries (Windows 10 and 11 read these at every size) ---------------------------------------------------
const sizes = [16, 20, 24, 32, 40, 48, 64, 256];
const images = sizes.map((s) => png(s <= 32 ? small : mark, s));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s === 256 ? 0 : s, e); header.writeUInt8(s === 256 ? 0 : s, e + 1);
  header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
write('public/press/app.ico', Buffer.concat([header, ...images]));

// ---- wordmark: the name as outlines (no font needed to open the file) -------------------------------------------------
const font = read('node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-700-normal.woff');
const FS = 132;
const textSvg = await satori(
  { type: 'div', props: { style: { display: 'flex', fontFamily: 'A', fontWeight: 700, fontSize: FS, letterSpacing: -2, color: '#000' }, children: name } },
  { width: 4000, height: 256, fonts: [{ name: 'A', data: font, weight: 700, style: 'normal' }] },
);
const paths = [...textSvg.matchAll(/<path[^>]*d="([^"]+)"[^>]*\/>/g)].map((m) => m[1]);
// Path data from satori is absolute x,y pairs, so the even numbers are x and the odd ones y.
const nums = paths.map((d) => [...d.matchAll(/-?\d+(?:\.\d+)?/g)].map((n) => Number(n[0])));
const xs = nums.flatMap((n) => n.filter((_, i) => i % 2 === 0));
const ys = nums.flatMap((n) => n.filter((_, i) => i % 2 === 1));
const textWidth = Math.ceil(Math.max(...xs));
const dy = Math.round(128 - (Math.min(...ys) + Math.max(...ys)) / 2);   // centre the letters on the mark
const markBody = mark.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/id="(bg|glow)"/g, 'id="wm-$1"').replace(/url\(#(bg|glow)\)/g, 'url(#wm-$1)');
const gap = 56;
const W = 256 + gap + textWidth + 8;
const wordmark = (fill) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 256" width="${W}" height="256">
  <title>${name}</title>
  ${markBody}
  <g transform="translate(${256 + gap} ${dy})" fill="${fill}">${paths.map((d) => `<path d="${d}"/>`).join('')}</g>
</svg>
`;
for (const [variant, fill] of [['light', '#1A1D23'], ['dark', '#FFFFFF']]) {
  const svg = wordmark(fill);
  write(`public/press/logo-wordmark-${variant}.svg`, svg);
  write(`public/press/logo-wordmark-${variant}.png`, png(svg, 1600));
}
