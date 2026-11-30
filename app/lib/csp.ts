/**
 * The network half of the Content-Security-Policy, emitted as a `<meta>` tag
 * at build time. `scripts/csp-hashes.mjs` then appends `script-src` with the
 * sha256 of every inline script of each page (no 'unsafe-inline' for scripts).
 * The rest of the policy (frame-ancestors, form-action, etc.) is the header in
 * .htaccess. The contact form is a native POST to the same origin, so it needs
 * no extra origin here.
 */
export function networkPolicy(): string {
  // `font-src data:` because Vite inlines small fonts as data: URIs.
  // `style-src` allows inline styles: React and Tailwind emit `style="..."`
  // attributes, which `default-src 'self'` alone would block.
  return "default-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:";
}
