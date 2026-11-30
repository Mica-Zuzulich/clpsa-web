import { describe, expect, it } from 'vitest';

import { networkPolicy } from './csp';

describe('networkPolicy', () => {
  it('only allows same-origin requests', () => {
    expect(networkPolicy()).toContain("default-src 'self'; connect-src 'self';");
  });

  // Without it, anything the header policy does not name would be unrestricted.
  it('keeps default-src locked to self', () => {
    expect(networkPolicy()).toMatch(/^default-src 'self';/);
  });

  it('never allows unsafe-inline for scripts', () => {
    expect(networkPolicy()).not.toMatch(/script-src[^;]*unsafe-inline/);
  });
});
