import type { CategoryId } from '~/lib/taxonomy';

/**
 * Antecedentes: selección de obras del brochure, agrupadas
 * con la taxonomía única (app/lib/taxonomy.ts). Es un registro escrito: no
 * lleva fotos ni descripciones. `obraSlug` enlaza a la galería de la página
 * Obras (OBRAS en app/lib/obras.ts) cuando esa obra tiene fotos.
 */
export type TrackRecordEntry = {
  name: string;
  /** Opcional: el brochure no indica lugar en todas las obras. */
  place?: string;
  year?: number;
  category: CategoryId;
  /** Slug en OBRAS si la obra tiene galería. */
  obraSlug?: string;
};

export const TRACK_RECORD: TrackRecordEntry[] = [
  // --- Arquitectura ---
  {
    name: 'Alcaidía Ituzaingó',
    year: 2003,
    category: 'architecture',
    obraSlug: 'alcaidia-ituzaingo',
  },
  { name: 'Alcaidía Junín', year: 2006, category: 'architecture', obraSlug: 'alcaidia-junin' },
  {
    name: 'CAPS La Rotonda',
    place: 'Florencio Varela',
    year: 2024,
    category: 'architecture',
    obraSlug: 'caps-la-rotonda',
  },
  {
    name: 'Puesta en valor Edificio ARBA',
    place: 'Morón',
    year: 2025,
    category: 'architecture',
    obraSlug: 'arba-moron',
  },
  {
    name: 'Módulo de detención para internos anexo a unidad penal Nro. 28',
    place: 'Magdalena Este',
    year: 1998,
    category: 'architecture',
  },
  {
    name: 'Construcción Escuela Primaria N° 84 B° Los Hornos',
    place: 'Cuartel V, Moreno',
    year: 2019,
    category: 'architecture',
  },
  {
    name: 'Hospital Cetrángolo',
    place: 'Florida, Buenos Aires',
    year: 2018,
    category: 'architecture',
  },
  {
    name: 'Resonador Hospital Belgrano',
    place: 'General San Martín',
    year: 2024,
    category: 'architecture',
    obraSlug: 'resonador-hops-belgrano',
  },

  // --- Restauración ---
  {
    name: 'Restauración Catedral de La Plata',
    place: 'La Plata',
    year: 1999,
    category: 'restoration',
  },
  {
    name: 'Restauración Cementerio Municipal',
    place: 'La Plata',
    year: 1999,
    category: 'restoration',
  },
  {
    name: 'Restauración y puesta en valor Casa del Puente',
    place: 'Mar del Plata',
    year: 2009,
    category: 'restoration',
    obraSlug: 'casa-del-puente',
  },
  {
    name: 'Consolidación y puesta en valor de las fachadas del Hotel Provincial',
    place: 'Mar del Plata',
    year: 2005,
    category: 'restoration',
    obraSlug: 'hotel-provincial',
  },
  {
    name: 'Cementerio Municipal, construcción y parquización',
    place: 'Guernica',
    year: 1999,
    category: 'restoration',
  },
  {
    name: 'Restauración y puesta en valor Instituto Unzué',
    place: 'Mar del Plata',
    year: 2016,
    category: 'restoration',
    obraSlug: 'instituto-unzue',
  },

  // --- Ingeniería hidráulica ---
  {
    name: 'Reacondicionamiento y adaptación de Estación de Bombeo Principal de Líquidos Cloacales',
    place: 'Monte Hermoso',
    year: 2024,
    category: 'hydraulic',
    obraSlug: 'imp-y-eb-monte-hermoso',
  },
  // [CONFIRMAR] que la galería "RSC Las Heras" es esta obra (el nombre de la carpeta no lo dice).
  {
    name: 'Desagües Cloacales Zona 6',
    place: 'General Las Heras',
    year: 2024,
    category: 'hydraulic',
    obraSlug: 'rsc-las-heras',
  },
  {
    name: 'Desagües pluviales Cuenca Zoológico',
    year: 2019,
    category: 'hydraulic',
    obraSlug: 'desagues-pluviales-arroyo-zoologico',
  },
  {
    name: 'Limpieza y adecuación Las Marianas y alcantarillas de hormigón',
    year: 2005,
    category: 'hydraulic',
  },
  { name: 'Limpieza de puentes, Río Luján, Ruta 9', year: 2016, category: 'hydraulic' },
  { name: 'Limpieza canal El Pompeyo', year: 2004, category: 'hydraulic' },

  // --- Ingeniería vial ---
  // [CONFIRMAR] que la galería "ruta-6" (foto rotulada "2003") es este Tramo 6 (2007): los años no coinciden.
  {
    name: 'Ruta provincial N° 6, Tramo 6 I, Sección I y II',
    year: 2007,
    category: 'road',
    obraSlug: 'ruta-6',
  },
  {
    name: 'Calle peatonal: pavimentos, veredas y desagües',
    place: 'Junín',
    year: 2005,
    category: 'road',
  },

  // --- Espacios públicos ---
  {
    name: 'Reserva Natural El Durazno',
    place: 'Marcos Paz',
    year: 2025,
    category: 'public-spaces',
    obraSlug: 'reserva-el-durazno',
  },
  {
    name: 'Parque Público Ciudad Universitaria, Plaza de la Memoria',
    place: 'CABA',
    year: 2001,
    category: 'public-spaces',
  },

  // --- Desarrollos inmobiliarios ---
  {
    name: 'Edificio de viviendas, Calle 10 esquina 56',
    place: 'La Plata',
    year: 2002,
    category: 'real-estate',
  },
  // [CONFIRMAR] que la galería "Edif. Núñez" es el Edificio Correa 2250 (solo coincide la zona).
  {
    name: 'Edificio Correa 2250',
    place: 'CABA',
    year: 2025,
    category: 'real-estate',
    obraSlug: 'edif-nunez',
  },
  {
    name: 'Edificio Calle 9 N° 1338',
    place: 'La Plata',
    year: 2017,
    category: 'real-estate',
  },
];
