import { getEntry, getCollection } from 'astro:content';
import type { Locale } from '~/i18n';

/** Page copy for a locale, falling back to English while a page is not yet translated. */
export async function pageCopy<T = Record<string, any>>(page: string, locale: Locale): Promise<T> {
  const entry = (await getEntry('copy', `${locale}/${page}`)) ?? (await getEntry('copy', `en/${page}`));
  if (!entry) throw new Error(`Missing page copy: ${page}`);
  return entry.data as T;
}

export async function faqItems(tag: string, locale: Locale) {
  const entry = (await getEntry('faq', locale)) ?? (await getEntry('faq', 'en'));
  return (entry?.data.items ?? []).filter((i) => i.tags.includes(tag));
}

export async function testimonials(locale: Locale) {
  const entry = (await getEntry('testimonials', locale)) ?? (await getEntry('testimonials', 'en'));
  return entry?.data.items ?? [];
}

export async function competitors() {
  return (await getCollection('compare')).sort((a, b) => a.data.order - b.data.order);
}

export async function testedApps(showTodos: boolean) {
  const entry = await getEntry('apps', 'tested');
  return (entry?.data.apps ?? []).filter((a) => a.status === 'tested' || showTodos);
}

export async function networkConnections(locale: Locale) {
  const entry = (await getEntry('network', locale)) ?? (await getEntry('network', 'en'));
  return entry?.data.connections ?? [];
}
