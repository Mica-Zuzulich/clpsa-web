import { describe, expect, it } from 'vitest';

import { networkPolicy } from './csp';

describe('networkPolicy', () => {
  it('allows the form service origin, not its path', () => {
    const policy = networkPolicy('https://forms.example.test/some/path');

    expect(policy).toContain("connect-src 'self' https://forms.example.test");
    expect(policy).not.toContain('/some/path');
  });

  it('only allows same-origin requests while the form URL is the placeholder', () => {
    expect(networkPolicy('[URL_FORMULARIO]')).toContain("default-src 'self'; connect-src 'self';");
  });

  // Without it, anything the header policy does not name would be unrestricted.
  it('keeps default-src locked to self', () => {
    expect(networkPolicy('https://forms.example.test')).toMatch(/^default-src 'self';/);
  });

  it('never allows unsafe-inline for scripts', () => {
    expect(networkPolicy('https://forms.example.test')).not.toMatch(/script-src[^;]*unsafe-inline/);
  });
});
