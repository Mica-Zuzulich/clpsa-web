import { env } from '~/lib/env';

/**
 * The network half of the Content-Security-Policy, emitted as a `<meta>` tag
 * at build time. The rest of the policy is the header in customHttp.yml.
 *
 * Split because the backend origin must not be committed: Amplify reads
 * customHttp.yml as static config (no env substitution), while this is built
 * from VITE_API_URL, which each Amplify branch sets for itself. A browser
 * enforces both policies, so a request has to pass the header's directives
 * and this one's — the header just leaves `default-src`/`connect-src` to us.
 */
export function networkPolicy(apiUrl: string = env.VITE_API_URL): string {
  const api = new URL(apiUrl).origin;
  return `default-src 'self'; connect-src 'self' ${api} https://challenges.cloudflare.com`;
}
