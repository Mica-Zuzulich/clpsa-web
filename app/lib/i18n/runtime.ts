import { assertIsLocale, baseLocale, cookieName, overwriteGetLocale } from '~/paraglide/runtime';

import { isLocale, type Locale } from './locales';

let prerenderLocale: string = baseLocale;

// During prerender there is no `window`, so Paraglide's `url` strategy has
// nothing to read the locale from. The root layout feeds it the locale it
// derived from the route instead. In the browser the `url` strategy resolves
// natively, so the override is deliberately not installed there.
if (typeof window === 'undefined') {
  overwriteGetLocale(() => assertIsLocale(prerenderLocale));
}

export function setPrerenderLocale(locale: Locale): void {
  if (typeof window === 'undefined') {
    prerenderLocale = locale;
  }
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split('/')[1];
  return isLocale(segment) ? segment : baseLocale;
}

export function localizePath(path: string, locale: Locale): string {
  const normalized = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

/** Swaps the locale segment of the current path, preserving hash and query. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  const rest = isLocale(segments[0]) ? segments.slice(1) : segments;
  return `/${[locale, ...rest].join('/')}`;
}

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/**
 * Persists an explicit locale choice so a later visit to `/` honours it.
 *
 * Lives here rather than in the switcher component because a bare
 * `document.cookie` write inside a component trips `react-hooks/immutability`,
 * and cookie persistence is i18n plumbing regardless.
 */
export function rememberLocale(locale: Locale): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${cookieName}=${locale}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
}
