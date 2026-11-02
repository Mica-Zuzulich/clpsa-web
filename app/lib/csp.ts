import { contactEndpoint, FORM_URL_PLACEHOLDER } from '~/lib/env';

/**
 * The network half of the Content-Security-Policy, emitted as a `<meta>` tag
 * at build time. The rest of the policy is the header in customHttp.yml.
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
  return `default-src 'self'; connect-src 'self'${origin}`;
}
