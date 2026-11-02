import { m } from '~/paraglide/messages';

export type NavItem = {
  /** Ruta sin idioma; se prefija con el idioma activo al renderizar. */
  path: string;
  label: () => string;
  /** Submenú desplegable (marcadores hasta tener contenido real). */
  children?: Array<() => string>;
};

/** Menú principal: cada ítem lleva a su propia página. */
export const NAV_ITEMS: NavItem[] = [
  { path: '/about', label: () => m.nav_company() },
  { path: '/clients', label: () => m.nav_clients() },
  { path: '/track-record', label: () => m.nav_track_record() },
  { path: '/facilities', label: () => m.nav_facilities() },
  { path: '/equipment', label: () => m.nav_equipment() },
  {
    path: '/work',
    label: () => m.nav_work(),
    children: [() => m.nav_work_item_1(), () => m.nav_work_item_2(), () => m.nav_work_item_3()],
  },
  {
    path: '/services',
    label: () => m.nav_services(),
    children: [
      () => m.nav_services_item_1(),
      () => m.nav_services_item_2(),
      () => m.nav_services_item_3(),
    ],
  },
  { path: '/contact', label: () => m.nav_contact() },
];
