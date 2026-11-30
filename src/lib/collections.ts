import { getCollection } from 'astro:content';
import type { Locale } from '~/i18n';

/** Entries are stored as <locale>/<slug>; these helpers return the slug and filter by locale. */
export const slugOf = (id: string) => id.split('/').slice(1).join('/') || id;

const sections = ['Getting started', 'Using it', 'Your licence', 'Fixing problems'] as const;

export async function docsFor(locale: Locale) {
  const all = await getCollection('docs', (e) => e.id.startsWith(`${locale}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}
export async function docsBySection(locale: Locale) {
  const docs = await docsFor(locale);
  return sections.map((s) => ({ section: s, items: docs.filter((d) => d.data.section === s) })).filter((g) => g.items.length);
}

/** Drafts show in `npm run dev` or with PUBLIC_SHOW_DRAFTS=true, never in a normal build. */
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === 'true';

export async function postsFor(locale: Locale) {
  const all = await getCollection('blog', (e) => e.id.startsWith(`${locale}/`) && (showDrafts || !e.data.draft));
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function releases() {
  const all = await getCollection('changelog', (e) => showDrafts || !e.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.data.version.localeCompare(a.data.version, 'en', { numeric: true }));
}

export async function legalFor(locale: Locale) {
  return (await getCollection('legal', (e) => e.id.startsWith(`${locale}/`))).sort((a, b) => a.data.order - b.data.order);
}

export const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
