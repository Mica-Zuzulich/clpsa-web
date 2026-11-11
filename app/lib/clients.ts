/**
 * Clientes del brochure (pág. 15, ver datos-cliente.md).
 *
 * LOGOS: para mostrar el logo de un cliente basta con copiar el archivo a
 * public/assets/clientes/<slug>.webp, donde <slug> es el nombre en minúsculas,
 * sin tildes y con guiones (ver `clientSlug`; la lista completa está en
 * clientes-logos.md). Sin archivo se muestra el nombre en texto.
 */
export type Client = {
  name: string;
  /** Slug de la obra cargada en public/assets/obras/ con la que se enlaza (a la página de Obras). */
  obra?: string;
  /**
   * Foto de una obra relacionada (ruta dentro de public/assets/obras/) que se
   * muestra al pasar el mouse en la página Clientes. Sin dato claro, queda sin foto.
   */
  photo?: string;
};

// Solo las claves del glob (nombres de archivo): no se importa ninguno. Con
// public/assets/clientes/<slug>.webp presente, el cliente tiene logo.
const LOGO_FILES = new Set(
  Object.keys(import.meta.glob('/public/assets/clientes/*.webp')).map((path) =>
    path.replace('/public', '')
  )
);

/** Ruta pública del logo del cliente, o undefined si el archivo no existe. */
export function clientLogo(client: Client): string | undefined {
  const path = `/assets/clientes/${clientSlug(client.name)}.webp`;
  return LOGO_FILES.has(path) ? path : undefined;
}

export function clientSlug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const PUBLIC_CLIENTS: Client[] = [
  // [CONFIRMAR] relación: el brochure ubica en CABA el Edificio Correa 2250 y el Parque Ciudad Universitaria; la foto de Núñez es solo por zona.
  { name: 'Gobierno de la Ciudad de Buenos Aires', photo: 'edif-nunez/02.webp' },
  // [CONFIRMAR] relación: obra pública provincial (hospital/CAPS), no indicada por nombre.
  { name: 'Gobierno de la Provincia de Buenos Aires', photo: 'caps-la-rotonda/01.webp' },
  { name: 'Gobierno de la Provincia del Neuquén' },
  { name: 'Gobierno de San Juan' },
  // [CONFIRMAR] relación: obra de red de agua en La Plata, cliente no indicado.
  { name: 'Municipalidad de La Plata', photo: 'recambio-red-agua-la-plata/01.webp' },
  // [CONFIRMAR] relación: obra de restauración en Mar del Plata (partido de General Pueyrredon), cliente no indicado.
  { name: 'Municipalidad de General Pueyrredon', photo: 'casa-del-puente/01.webp' },
  { name: 'Ministerio de Obras Públicas (Argentina)' },
  { name: 'Banco Provincia' },
  // [CONFIRMAR] que la obra "Puesta en valor Edificio ARBA" (Morón) es para este cliente.
  { name: 'ARBA', obra: 'arba-moron', photo: 'arba-moron/01.webp' },
  // [CONFIRMAR] relación: ABSA es agua y cloacas en Buenos Aires; la estación de bombeo de Monte Hermoso podría ser de otro cliente.
  { name: 'ABSA', photo: 'imp-y-eb-monte-hermoso/02.webp' },
  { name: 'Comisión Nacional de Energía Atómica' },
  { name: 'OPISU' },
  { name: 'ComiRec (Comité de Cuenca del Río Reconquista)' },
];

export const PRIVATE_CLIENTS: Client[] = [
  { name: 'CONINSA S.A.' },
  { name: 'TECMA S.A. Construcciones' },
  { name: 'GAME S.A.' },
  { name: 'Elecsur' },
  // [CONFIRMAR] que las obras de las carpetas "Banco Los Tilos" / "Los Tilos Piso 7 y 8" son para este cliente.
  { name: 'Los Tilos', obra: 'banco-los-tilos', photo: 'banco-los-tilos/01.webp' },
  // [CONFIRMAR] que la obra "Muro TK Pampa Energía" es para este cliente.
  { name: 'Pampa Energía', obra: 'muro-tk-pampa-energia', photo: 'muro-tk-pampa-energia/04.webp' },
  { name: 'Edelap' },
];

/** Adelanto del inicio: unos pocos clientes; la lista completa está en la página Clientes. */
const PREVIEW_NAMES = [
  'Gobierno de la Ciudad de Buenos Aires',
  'Gobierno de la Provincia de Buenos Aires',
  'Municipalidad de La Plata',
  'ARBA',
  'Pampa Energía',
  'Edelap',
];

export const PREVIEW_CLIENTS: Client[] = [...PUBLIC_CLIENTS, ...PRIVATE_CLIENTS].filter((client) =>
  PREVIEW_NAMES.includes(client.name)
);
