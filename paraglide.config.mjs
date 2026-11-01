/** @type {const} */
export const locales = /** @type {['en', 'es']} */ (['en', 'es']);

export const baseLocale = 'en';

/**
 * Shared by the Vite plugin and the standalone compile script so both emit
 * identical output. The `paraglide-js compile` CLI cannot express `urlPatterns`
 * or `emitTsDeclarations`, so it is deliberately not used.
 *
 * @type {import('@inlang/paraglide-js').CompilerOptions}
 */
export const paraglideCompilerOptions = {
  project: './project.inlang',
  outdir: './app/paraglide',
  emitTsDeclarations: true,
  // `url` first so a locale-prefixed path always wins; `cookie` remembers an
  // explicit switch; `preferredLanguage` handles a first visit to `/`.
  strategy: ['url', 'cookie', 'preferredLanguage', 'baseLocale'],
  urlPatterns: [
    {
      pattern: '/:path(.*)?',
      localized: locales.map((locale) => [locale, `/${locale}/:path(.*)?`]),
    },
  ],
};
