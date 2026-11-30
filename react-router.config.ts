import type { Config } from '@react-router/dev/config';

import { locales } from './app/lib/i18n/locales';
import { VISIBLE_PATHS } from './app/lib/pages.mjs';

export default {
  ssr: false,
  prerender: {
    paths: [
      '/',
      ...locales.flatMap((locale) => [
        `/${locale}`,
        ...VISIBLE_PATHS.map((path) => `/${locale}${path}`),
        `/${locale}/gracias`,
      ]),
    ],
    // The active locale is module-level state during prerender (see
    // app/lib/i18n/runtime.ts). Rendering paths in parallel would let one
    // path's locale bleed into another's HTML.
    concurrency: 1,
  },
} satisfies Config;
