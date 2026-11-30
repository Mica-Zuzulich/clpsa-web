import type { CategoryId } from '~/lib/taxonomy';

/**
 * Obras destacadas del inicio (4). `cover` es una foto distinta de la portada que la página Obras usa para la misma obra. Nombres, lugares y años tomados del brochure.
 * Las fotos están en public/assets/obras/<slug>/.
 */
export type FeaturedObra = {
  slug: string;
  name: string;
  /** Opcional: algunas obras no tienen lugar o año confirmado. */
  place?: string;
  year?: number;
  /** Archivo dentro de public/assets/obras/<slug>/. */
  cover: string;
  /** Cantidad de fotos en public/assets/obras/<slug>/ (01.webp, 02.webp, ...). */
  photos: number;
};

export const FEATURED_OBRAS: FeaturedObra[] = [
  {
    slug: 'alcaidia-ituzaingo',
    name: 'Alcaidía Ituzaingó',
    cover: '01.webp',
    photos: 2,
  },
  {
    slug: 'arba-moron',
    name: 'Puesta en valor Edificio ARBA',
    place: 'Morón',
    year: 2025,
    cover: '02.webp',
    photos: 4,
  },
  {
    slug: 'resonador-hops-belgrano',
    name: 'Resonador Hospital Belgrano',
    place: 'General San Martín',
    year: 2024,
    cover: '02.webp',
    photos: 4,
  },
  {
    slug: 'reserva-el-durazno',
    name: 'Reserva Natural El Durazno',
    place: 'Marcos Paz',
    year: 2025,
    cover: '01.webp',
    photos: 4,
  },
];

export const obraPhoto = (slug: string, file: string) => `/assets/obras/${slug}/${file}`;

/**
 * Portfolio de la página Obras: una entrada por carpeta de public/assets/obras/.
 *
 * `name`, `place` y `year` de las obras del brochure salen del brochure.
 * Las marcadas `provisional` NO figuran en el brochure: el nombre sale de la
 * carpeta y la categoría es una asignación provisoria. [CONFIRMAR] con el cliente
 * nombre, lugar, año y categoría de cada una.
 */
export type Obra = {
  slug: string;
  name: string;
  place?: string;
  year?: number;
  categories: CategoryId[];
  cover: string;
  photos: number;
  /** true = no figura en el brochure; nombre y categoría a confirmar. */
  provisional?: boolean;
};

export const OBRAS: Obra[] = [
  // --- Obras del brochure (categoría según el brochure) ---
  {
    slug: 'caps-la-rotonda',
    name: 'CAPS La Rotonda',
    place: 'Florencio Varela',
    year: 2024,
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
  },
  {
    slug: 'arba-moron',
    name: 'Puesta en valor Edificio ARBA',
    place: 'Morón',
    year: 2025,
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
  },
  {
    slug: 'resonador-hops-belgrano',
    name: 'Resonador Hospital Belgrano',
    place: 'General San Martín',
    year: 2024,
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
  },
  {
    slug: 'reserva-el-durazno',
    name: 'Reserva Natural El Durazno',
    place: 'Marcos Paz',
    year: 2025,
    categories: ['public-spaces'],
    cover: '02.webp',
    photos: 4,
  },
  {
    slug: 'imp-y-eb-monte-hermoso',
    name: 'Estación de bombeo de líquidos cloacales',
    place: 'Monte Hermoso',
    year: 2024,
    categories: ['hydraulic'],
    cover: '01.webp',
    photos: 4,
  },
  // [CONFIRMAR] que "RSC Las Heras" es la obra "Desagües cloacales Zona 6, Gral. Las Heras" del brochure.
  {
    slug: 'rsc-las-heras',
    name: 'Desagües cloacales Zona 6',
    place: 'General Las Heras',
    year: 2024,
    categories: ['hydraulic'],
    cover: '01.webp',
    photos: 3,
  },
  // [CONFIRMAR] que "Edif. Núñez" es el "Edificio Correa 2250, CABA 2025" del brochure.
  {
    slug: 'edif-nunez',
    name: 'Edificio Correa 2250',
    place: 'CABA',
    year: 2025,
    categories: ['real-estate'],
    cover: '04.webp',
    photos: 4,
  },
  {
    slug: 'hotel-provincial',
    name: 'Fachadas del Hotel Provincial',
    place: 'Mar del Plata',
    year: 2005,
    categories: ['restoration'],
    cover: '01.webp',
    photos: 1,
  },
  {
    slug: 'casa-del-puente',
    name: 'Casa del Puente',
    place: 'Mar del Plata',
    year: 2009,
    categories: ['restoration'],
    cover: '01.webp',
    photos: 1,
  },
  {
    slug: 'instituto-unzue',
    name: 'Instituto Unzué',
    place: 'Mar del Plata',
    year: 2016,
    categories: ['restoration'],
    cover: '01.webp',
    photos: 2,
  },
  // [CONFIRMAR] que la foto "ruta6 - prov de bs as 2003" es el Tramo 6, Secciones I y II (2007) del brochure: el año del archivo (2003) no coincide.
  {
    slug: 'ruta-6',
    name: 'Ruta provincial Nº 6, Tramo 6',
    categories: ['road'],
    cover: '01.webp',
    photos: 3,
  },
  {
    slug: 'desagues-pluviales-arroyo-zoologico',
    name: 'Desagües pluviales Cuenca Arroyo El Zoológico',
    place: 'La Plata y Berisso',
    year: 2019,
    categories: ['hydraulic'],
    cover: '01.webp',
    photos: 1,
  },
  {
    slug: 'alcaidia-ituzaingo',
    name: 'Alcaidía Ituzaingó',
    categories: ['architecture'],
    cover: '02.webp',
    photos: 2,
  },
  {
    slug: 'alcaidia-junin',
    name: 'Alcaidía Junín',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 1,
  },

  // --- Provisorias: no figuran en el brochure [CONFIRMAR nombre, lugar, año y categoría] ---
  // Hospitales y centros de salud: categoría provisoria por analogía con Hospital Belgrano y CAPS La Rotonda.
  {
    slug: 'hosp-iriarte',
    name: 'Hospital Iriarte',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'hosp-paroissien',
    name: 'Hospital Paroissien',
    categories: ['architecture'],
    cover: '02.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'hosp-tetamanti',
    name: 'Hospital Tetamanti',
    categories: ['architecture'],
    cover: '02.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'hosp-villa-gesell',
    name: 'Hospital Villa Gesell',
    categories: ['architecture'],
    cover: '02.webp',
    photos: 2,
    provisional: true,
  },
  {
    slug: 'resonador-hosp-rossi',
    name: 'Resonador Hospital Rossi',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'caps-tigre',
    name: 'CAPS Tigre',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'caps-tres-de-febrero',
    name: 'CAPS Tres de Febrero',
    categories: ['architecture'],
    cover: '04.webp',
    photos: 4,
    provisional: true,
  },
  // Edificios institucionales: arquitectura provisoria.
  {
    slug: 'cp-la-costa',
    name: 'CP La Costa',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'cp-madariaga',
    name: 'CP Madariaga',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  // Remodelaciones de oficinas: arquitectura provisoria.
  {
    slug: 'banco-los-tilos',
    name: 'Banco Los Tilos',
    categories: ['architecture'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'los-tilos-piso-7-y-8',
    name: 'Los Tilos, pisos 7 y 8',
    categories: ['architecture'],
    cover: '02.webp',
    photos: 4,
    provisional: true,
  },
  // Viviendas: desarrollo inmobiliario provisorio.
  {
    slug: 'fincas',
    name: 'Fincas',
    categories: ['real-estate'],
    cover: '01.webp',
    photos: 4,
    provisional: true,
  },
  // [CONFIRMAR] categoría: muro de contención en una planta industrial, no encaja claramente en ninguna de las 6.
  {
    slug: 'muro-tk-pampa-energia',
    name: 'Muro TK Pampa Energía',
    categories: ['architecture'],
    cover: '02.webp',
    photos: 4,
    provisional: true,
  },
  {
    slug: 'recambio-red-agua-la-plata',
    name: 'Recambio de red de agua potable',
    place: 'La Plata',
    categories: ['hydraulic'],
    cover: '01.webp',
    photos: 1,
    provisional: true,
  },
];
