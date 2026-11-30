/** Add a locale here, add its strings in ui/<code>.ts and its content folders, and the routes follow. */
export const locales = ['en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; name: string }> = {
  en: { htmlLang: 'en-GB', ogLocale: 'en_GB', name: 'English' },
};
