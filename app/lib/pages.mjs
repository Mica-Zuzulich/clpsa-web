/**
 * Páginas internas del sitio (rutas sin idioma). `hidden: true` la saca del
 * menú, del footer, del prerender y del sitemap sin borrar su ruta ni sus
 * archivos: para retomarla, basta con quitar el flag.
 *
 * Es .mjs sin dependencias para que lo lean también react-router.config.ts y
 * scripts/generate-seo-files.mjs.
 *
 * @type {ReadonlyArray<{ path: string; hidden?: boolean }>}
 */
export const PAGES = [
  { path: '/about' },
  { path: '/clients' },
  { path: '/track-record' },
  // Sin datos todavía (instalaciones y equipamiento): ocultas hasta tenerlos.
  { path: '/facilities', hidden: true },
  { path: '/equipment', hidden: true },
  { path: '/work' },
  { path: '/services' },
  { path: '/contact' },
];

/** Rutas visibles (sin las marcadas `hidden`). */
export const VISIBLE_PATHS = PAGES.filter((page) => !page.hidden).map((page) => page.path);

/** @param {string} path */
export const isPageHidden = (path) => PAGES.some((page) => page.path === path && page.hidden);
