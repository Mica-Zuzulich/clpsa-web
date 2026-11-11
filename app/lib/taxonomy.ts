import {
  Building,
  Building2,
  Droplets,
  Landmark,
  Route,
  Trees,
  type LucideIcon,
} from 'lucide-react';

import { m } from '~/paraglide/messages';

/**
 * Taxonomía única del sitio: las 6 categorías del brochure. La usan el menú,
 * Servicios, Obras y Antecedentes. Para agregar o renombrar una categoría se
 * toca solo este archivo (y sus textos en messages/).
 */
export const CATEGORY_IDS = [
  'architecture',
  'restoration',
  'hydraulic',
  'road',
  'public-spaces',
  'real-estate',
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export type Category = {
  id: CategoryId;
  label: () => string;
  description: () => string;
  /** Ícono de lucide-react que acompaña al servicio en el inicio y en Servicios. */
  icon: LucideIcon;
};

export const CATEGORIES: Category[] = [
  {
    id: 'architecture',
    label: () => m.category_architecture_title(),
    description: () => m.category_architecture_description(),
    icon: Building2,
  },
  {
    id: 'restoration',
    label: () => m.category_restoration_title(),
    description: () => m.category_restoration_description(),
    icon: Landmark,
  },
  {
    id: 'hydraulic',
    label: () => m.category_hydraulic_title(),
    description: () => m.category_hydraulic_description(),
    icon: Droplets,
  },
  {
    id: 'road',
    label: () => m.category_road_title(),
    description: () => m.category_road_description(),
    icon: Route,
  },
  {
    id: 'public-spaces',
    label: () => m.category_public_spaces_title(),
    description: () => m.category_public_spaces_description(),
    icon: Trees,
  },
  {
    id: 'real-estate',
    label: () => m.category_real_estate_title(),
    description: () => m.category_real_estate_description(),
    icon: Building,
  },
];

export function isCategoryId(value: string | null | undefined): value is CategoryId {
  return CATEGORY_IDS.some((id) => id === value);
}

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((category) => category.id === id)!.label();
}
