import { isPageHidden } from '~/lib/pages.mjs';
import { CATEGORIES } from '~/lib/taxonomy';
import { m } from '~/paraglide/messages';

export type NavChild = {
  label: () => string;
  /** Query string (con "?") y/o hash (con "#") que se agregan a la ruta del ítem. */
  suffix: string;
};

export type NavItem = {
  /** Ruta sin idioma; se prefija con el idioma activo al renderizar. */
  path: string;
  label: () => string;
  /** Submenú desplegable. */
  children?: NavChild[];
};

/**
 * Menú principal: cada ítem lleva a su propia página. Los submenús de Servicios
 * y Obras salen de la taxonomía única (app/lib/taxonomy.ts).
 */
const ALL_NAV_ITEMS: NavItem[] = [
  { path: '/about', label: () => m.nav_company() },
  { path: '/clients', label: () => m.nav_clients() },
  { path: '/track-record', label: () => m.nav_track_record() },
  { path: '/facilities', label: () => m.nav_facilities() },
  { path: '/equipment', label: () => m.nav_equipment() },
  {
    path: '/work',
    label: () => m.nav_work(),
    children: [
      { label: () => m.nav_work_all(), suffix: '' },
      ...CATEGORIES.map((category) => ({
        label: category.label,
        suffix: `?cat=${category.id}`,
      })),
    ],
  },
  {
    path: '/services',
    label: () => m.nav_services(),
    children: CATEGORIES.map((category) => ({
      label: category.label,
      suffix: `#${category.id}`,
    })),
  },
  { path: '/contact', label: () => m.nav_contact() },
];

/** Ítems visibles: los de páginas con `hidden: true` (app/lib/pages.mjs) no aparecen en el menú ni en el footer. */
export const NAV_ITEMS: NavItem[] = ALL_NAV_ITEMS.filter((item) => !isPageHidden(item.path));
