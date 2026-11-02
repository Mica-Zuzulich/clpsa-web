/**
 * Only `VITE_`-prefixed values reach the client bundle, and every one of them
 * is inlined into the prerendered HTML at build time. Validating at module load
 * turns a misconfigured deploy into a failed build rather than a broken page.
 *
 * Hand-rolled rather than schema-based on purpose: a validation library would
 * add ~15 KB gzipped to every visitor's download to check two strings.
 */
function required(name: string, value: string | undefined, fallback: string): string {
  const resolved = value ?? fallback;
  if (!resolved) {
    throw new Error(`Missing ${name}. See .env.example.`);
  }
  return resolved;
}

function assertUrl(name: string, value: string): string {
  try {
    new URL(value);
  } catch {
    throw new Error(`${name} must be an absolute URL, received "${value}".`);
  }
  return value.replace(/\/$/, '');
}

function assertEmail(name: string, value: string): string {
  if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(value)) {
    throw new Error(`${name} must be an email address, received "${value}".`);
  }
  return value;
}

function assertPhoneE164(name: string, value: string): string {
  if (!/^[1-9]\d{7,14}$/.test(value)) {
    throw new Error(
      `${name} must be an E.164 phone number without the leading "+", received "${value}".`
    );
  }
  return value;
}

export const EMAIL_PLACEHOLDER = '[EMAIL]';
export const PHONE_PLACEHOLDER = '[TELÉFONO]';

/** Valor opcional: sin definir (o vacío) devuelve el marcador; si está definido, se valida. */
function optional(
  value: string | undefined,
  placeholder: string,
  validate: (resolved: string) => string
): string {
  const trimmed = value?.trim();
  return trimmed ? validate(trimmed) : placeholder;
}

export const env = {
  VITE_SITE_URL: assertUrl(
    'VITE_SITE_URL',
    required('VITE_SITE_URL', import.meta.env.VITE_SITE_URL, 'http://localhost:5173')
  ),
  // Email público de contacto. Si falta se muestra [EMAIL] (sin enlace mailto).
  VITE_CONTACT_EMAIL: optional(import.meta.env.VITE_CONTACT_EMAIL, EMAIL_PLACEHOLDER, (v) =>
    assertEmail('VITE_CONTACT_EMAIL', v)
  ),
  // wa.me click-to-chat (E.164, sin "+"). Si falta, el botón de WhatsApp no se muestra.
  VITE_WHATSAPP_NUMBER: optional(import.meta.env.VITE_WHATSAPP_NUMBER, PHONE_PLACEHOLDER, (v) =>
    assertPhoneE164('VITE_WHATSAPP_NUMBER', v)
  ),
  // Teléfono para mostrar en la barra superior y el footer (texto libre, ej. "+54 11 0000-0000").
  VITE_CONTACT_PHONE: optional(import.meta.env.VITE_CONTACT_PHONE, PHONE_PLACEHOLDER, (v) => v),
  // Redes sociales (URL completa). Si falta, el ícono no se muestra.
  VITE_INSTAGRAM_URL: (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() ?? '',
} as const;

export const hasContactEmail = env.VITE_CONTACT_EMAIL !== EMAIL_PLACEHOLDER;
export const hasContactPhone = env.VITE_CONTACT_PHONE !== PHONE_PLACEHOLDER;
export const hasWhatsAppNumber = env.VITE_WHATSAPP_NUMBER !== PHONE_PLACEHOLDER;

/** Absolute site origin, trailing slash removed. */
export const siteUrl = env.VITE_SITE_URL;

/** Marcador hasta configurar el servicio que recibe el formulario de contacto. */
export const FORM_URL_PLACEHOLDER = '[URL_FORMULARIO]';

/**
 * Endpoint que recibe el formulario de contacto (POST JSON). Se configura con
 * VITE_FORM_URL; mientras no esté definida queda el marcador y el formulario
 * NO envía nada (ver contact-form.tsx).
 */
export const contactEndpoint: string =
  (import.meta.env.VITE_FORM_URL as string | undefined)?.trim() || FORM_URL_PLACEHOLDER;
