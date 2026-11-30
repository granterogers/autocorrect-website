/**
 * Open Graph / Twitter images, 1200×630, made at build time for every page: product name, page title, and the
 * before/after typing motif. Uses satori (layout -> SVG) and resvg (SVG -> PNG). Light theme, brand blue.
 */
import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { allPages } from '~/lib/pages';
import { site } from '~/config/site';

export async function getStaticPaths() {
  return (await allPages()).map((p) => ({ params: { slug: p.slug }, props: p }));
}

const root = process.cwd();
const fontDir = path.join(root, 'node_modules/@fontsource/atkinson-hyperlegible-next/files');
const regular = fs.readFileSync(path.join(fontDir, 'atkinson-hyperlegible-next-latin-400-normal.woff'));
const bold = fs.readFileSync(path.join(fontDir, 'atkinson-hyperlegible-next-latin-700-normal.woff'));
const logo = `data:image/png;base64,${fs.readFileSync(path.join(root, 'src/assets/logo.png')).toString('base64')}`;

const arrow = `data:image/svg+xml;base64,${Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#535c6b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>').toString('base64')}`;

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { title, kicker } = props as { title: string; kicker: string };
  const size = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
  const tree = h('div', { width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#f7f8fa', fontFamily: 'Atkinson', color: '#1a1d23', borderTop: '14px solid #1557c0' }, [
    h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
      { type: 'img', props: { src: logo, width: 56, height: 56, style: { borderRadius: 12 } } },
      h('div', { fontSize: 34, fontWeight: 700 }, site.product.name),
    ]),
    h('div', { display: 'flex', flexDirection: 'column', gap: 18 }, [
      kicker ? h('div', { fontSize: 28, color: '#1557c0', fontWeight: 700 }, kicker) : h('div', { display: 'flex' }, ''),
      h('div', { fontSize: size, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1, maxWidth: 1000 }, title),
    ]),
    h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28, color: '#535c6b' }, [
      h('div', { display: 'flex', alignItems: 'center', gap: 14 }, [
        h('div', { textDecoration: 'line-through', color: '#c4314b' }, 'teh'),
        { type: 'img', props: { src: arrow, width: 28, height: 28 } },
        h('div', { color: '#107c41', fontWeight: 700 }, 'the'),
        h('div', { marginLeft: 18 }, 'Private AI autocorrect for Windows'),
      ]),
      h('div', {}, site.product.domain),
    ]),
  ]);
  const svg = await satori(tree as any, {
    width: 1200, height: 630,
    fonts: [{ name: 'Atkinson', data: regular, weight: 400, style: 'normal' }, { name: 'Atkinson', data: bold, weight: 700, style: 'normal' }],
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
