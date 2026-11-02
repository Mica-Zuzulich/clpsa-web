import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { baseLocale, locales } from '../paraglide.config.mjs';

const OUT_DIR = 'build/client';

const siteUrl = (process.env.VITE_SITE_URL ?? 'http://localhost:5173').replace(/\/$/, '');

/** Paths within each locale. Add entries here as routes are added. */
const PATHS = [
  '',
  '/about',
  '/clients',
  '/track-record',
  '/facilities',
  '/equipment',
  '/work',
  '/services',
  '/contact',
];

function urlEntry(path) {
  // Every URL advertises all locale variants, which is what Google expects from
  // an i18n sitemap. A partial alternate set is treated as no signal at all.
  const alternates = locales
    .map(
      (locale) =>
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${siteUrl}/${locale}${path}"/>`
    )
    .concat(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/${baseLocale}${path}"/>`
    )
    .join('\n');

  return locales
    .map(
      (locale) =>
        `  <url>\n    <loc>${siteUrl}/${locale}${path}</loc>\n${alternates}\n    <changefreq>monthly</changefreq>\n    <priority>${path === '' ? '1.0' : '0.8'}</priority>\n  </url>`
    )
    .join('\n');
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PATHS.map(urlEntry).join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

await mkdir(OUT_DIR, { recursive: true });
await writeFile(join(OUT_DIR, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(join(OUT_DIR, 'robots.txt'), robots, 'utf8');

console.log(`Generated sitemap.xml (${locales.length * PATHS.length} urls) and robots.txt`);
