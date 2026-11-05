import { contactEndpoint, FORM_URL_PLACEHOLDER } from '~/lib/env';

/**
 * The network half of the Content-Security-Policy, emitted as a `<meta>` tag
 * at build time. `scripts/csp-hashes.mjs` then appends `script-src` with the
 * sha256 of every inline script of each page (no 'unsafe-inline' for scripts).
 * The rest of the policy (frame-ancestors, etc.) is the header in .htaccess.
 *
 * Split because the form service's origin must not be committed: it comes from
 * VITE_FORM_URL, which each deploy sets for itself. A browser enforces both
 * policies, so a request has to pass the header's directives and this one's —
 * the header just leaves `default-src`/`connect-src` to us.
 *
 * While the form URL is still the `[URL_FORMULARIO]` placeholder (or is not a
 * valid URL), only same-origin requests are allowed.
 */
export function networkPolicy(formUrl: string = contactEndpoint): string {
  let origin = '';
  if (formUrl !== FORM_URL_PLACEHOLDER) {
    try {
      origin = ` ${new URL(formUrl).origin}`;
    } catch {
      origin = '';
    }
  }
  // `font-src data:` because Vite inlines small fonts as data: URIs.
  // `style-src` allows inline styles: React and Tailwind emit `style="..."`
  // attributes, which `default-src 'self'` alone would block.
  return `default-src 'self'; connect-src 'self'${origin}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:`;
}
