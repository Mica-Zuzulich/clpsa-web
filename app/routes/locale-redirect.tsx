import { useEffect } from 'react';
import { useNavigate } from 'react-router';

import { baseLocale, isLocale, localeLabels, locales } from '~/lib/i18n/locales';
import { extractLocaleFromCookie, extractLocaleFromNavigator } from '~/paraglide/runtime';

export function meta() {
  // `/` holds no content and only forwards, so keep it out of the index and
  // let the per-locale pages carry the ranking signals.
  return [{ name: 'robots', content: 'noindex, follow' }];
}

function preferredLocale() {
  const fromCookie = extractLocaleFromCookie();
  if (isLocale(fromCookie)) return fromCookie;

  const fromNavigator = extractLocaleFromNavigator();
  if (isLocale(fromNavigator)) return fromNavigator;

  return baseLocale;
}

export default function LocaleRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/${preferredLocale()}`, { replace: true });
  }, [navigate]);

  // Rendered for the split second before the effect runs, and permanently for
  // crawlers and no-JS clients — so the locale pages stay reachable either
  // way. Visually hidden (`sr-only`) rather than removed: the links must
  // stay in the raw HTML for crawlers and screen readers, but showing them
  // to a normal browser only flashed a language picker for an instant before
  // the redirect fired. The `noscript` block is the only visible version,
  // for the genuine no-JS case where the effect above never runs.
  const links = locales.map((locale) => (
    <a
      key={locale}
      href={`/${locale}`}
      hrefLang={locale}
      className="text-primary underline underline-offset-4"
    >
      {localeLabels[locale]}
    </a>
  ));

  return (
    <>
      <nav className="sr-only">{links}</nav>
      <noscript>
        <nav className="flex min-h-dvh flex-col items-center justify-center gap-4">{links}</nav>
      </noscript>
    </>
  );
}
