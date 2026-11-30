import { defaultLocale, locales, localeMeta, type Locale } from './locales';
import { en, type UiKey } from './ui/en';
import { fill } from '~/lib/fill';

const dictionaries: Record<Locale, Record<UiKey, string>> = { en };

/** Returns t(key, vars): the UI string for this locale, with site tokens and any extra vars filled in. */
export function useT(locale: Locale = defaultLocale) {
  const dict = dictionaries[locale] ?? en;
  return (key: UiKey, vars: Record<string, string | number> = {}) => fill(dict[key] ?? en[key], vars);
}

/** '/pricing' -> '/pricing' for English, '/fr/pricing' for French; always respects the base path. */
export function localisedPath(path: string, locale: Locale = defaultLocale) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  return `${base}${prefix}${clean}`.replace(/\/{2,}/g, '/') || '/';
}

/** The locale-free path of a URL path, e.g. '/fr/pricing/' -> '/pricing/'. */
export function stripLocale(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let p = pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
  for (const code of locales as readonly string[]) {
    if (code !== defaultLocale && (p === `/${code}` || p.startsWith(`/${code}/`))) p = p.slice(code.length + 1) || '/';
  }
  return p;
}

export { locales, defaultLocale, localeMeta, type Locale };
