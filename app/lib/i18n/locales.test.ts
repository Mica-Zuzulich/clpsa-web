import { describe, expect, it } from 'vitest';

import {
  baseLocale as configBaseLocale,
  locales as configLocales,
} from '../../../paraglide.config.mjs';

import { baseLocale, isLocale, locales } from './locales';
import { localeFromPathname, localizePath, switchLocalePath } from './runtime';

describe('locale configuration', () => {
  // The build tooling reads paraglide.config.mjs and the app reads locales.ts.
  // They are separate files because one must be plain JS for Vite and the
  // scripts, so this guards the pair against drifting apart.
  it('matches the compiler configuration', () => {
    expect([...locales]).toEqual(configLocales);
    expect(baseLocale).toBe(configBaseLocale);
  });
});

describe('isLocale', () => {
  it.each(['en', 'es'])('accepts %s', (value) => {
    expect(isLocale(value)).toBe(true);
  });

  it.each(['fr', 'EN', '', 'en-US', undefined])('rejects %s', (value) => {
    expect(isLocale(value)).toBe(false);
  });
});

describe('localeFromPathname', () => {
  it.each([
    ['/en', 'en'],
    ['/es', 'es'],
    ['/es/anything', 'es'],
    ['/', 'en'],
    ['/unknown', 'en'],
  ])('resolves %s to %s', (pathname, expected) => {
    expect(localeFromPathname(pathname)).toBe(expected);
  });
});

describe('localizePath', () => {
  it.each([
    ['/', 'es', '/es'],
    ['/services', 'es', '/es/services'],
    ['services', 'en', '/en/services'],
  ])('localizes %s for %s', (path, locale, expected) => {
    expect(localizePath(path, locale as 'en' | 'es')).toBe(expected);
  });
});

describe('switchLocalePath', () => {
  it('swaps an existing locale segment', () => {
    expect(switchLocalePath('/en/services', 'es')).toBe('/es/services');
  });

  it('adds a locale when the path has none', () => {
    expect(switchLocalePath('/services', 'es')).toBe('/es/services');
  });

  it('handles the locale root', () => {
    expect(switchLocalePath('/en', 'es')).toBe('/es');
  });
});
