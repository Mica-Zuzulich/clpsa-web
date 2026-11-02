import type { Config } from '@react-router/dev/config';

import { locales } from './app/lib/i18n/locales';

export default {
  ssr: false,
  prerender: {
    paths: [
      '/',
      ...locales.flatMap((locale) => [
        `/${locale}`,
        `/${locale}/services`,
        `/${locale}/work`,
        `/${locale}/about`,
        `/${locale}/clients`,
        `/${locale}/track-record`,
        `/${locale}/facilities`,
        `/${locale}/equipment`,
        `/${locale}/contact`,
      ]),
    ],
    // The active locale is module-level state during prerender (see
    // app/lib/i18n/runtime.ts). Rendering paths in parallel would let one
    // path's locale bleed into another's HTML.
    concurrency: 1,
  },
} satisfies Config;
