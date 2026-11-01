export const locales = ['en', 'es'] as const;

export type Locale = (typeof locales)[number];

export const baseLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
};

export const localeHtmlLang: Record<Locale, string> = {
  en: 'en',
  es: 'es',
};
