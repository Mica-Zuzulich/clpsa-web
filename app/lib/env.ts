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

export const env = {
  VITE_SITE_URL: assertUrl(
    'VITE_SITE_URL',
    required('VITE_SITE_URL', import.meta.env.VITE_SITE_URL, 'http://localhost:5173')
  ),
  VITE_CONTACT_EMAIL: assertEmail(
    'VITE_CONTACT_EMAIL',
    required('VITE_CONTACT_EMAIL', import.meta.env.VITE_CONTACT_EMAIL, '')
  ),
  // Base URL only, no path — contactEndpoint below appends /api/contact.
  VITE_API_URL: assertUrl(
    'VITE_API_URL',
    required('VITE_API_URL', import.meta.env.VITE_API_URL, 'http://localhost:3000')
  ),
  // Public by design — unlike the secret key, this one is meant to ship to
  // the client. Use Cloudflare's published test site key in development
  // (see .env.example) until the real Turnstile site is provisioned.
  VITE_TURNSTILE_SITE_KEY: required(
    'VITE_TURNSTILE_SITE_KEY',
    import.meta.env.VITE_TURNSTILE_SITE_KEY,
    ''
  ),
  // wa.me click-to-chat number (E.164, no leading "+"). Not a secret — it's
  // rendered straight into the page as a plain link — but left unset here
  // like the other contact vars so a real number is never in source control.
  VITE_WHATSAPP_NUMBER: assertPhoneE164(
    'VITE_WHATSAPP_NUMBER',
    required('VITE_WHATSAPP_NUMBER', import.meta.env.VITE_WHATSAPP_NUMBER, '')
  ),
} as const;

/** Absolute site origin, trailing slash removed. */
export const siteUrl = env.VITE_SITE_URL;

/** chambify-backend's contact endpoint (T-07). */
export const contactEndpoint = `${env.VITE_API_URL}/api/contact`;
