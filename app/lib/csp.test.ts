import { describe, expect, it } from 'vitest';

import { networkPolicy } from './csp';

describe('networkPolicy', () => {
  it('allows the backend origin, not its path', () => {
    const policy = networkPolicy('https://api.example.test/some/path');

    expect(policy).toContain("connect-src 'self' https://api.example.test https://");
    expect(policy).not.toContain('/some/path');
  });

  // Without it, anything the header policy does not name would be unrestricted.
  it('keeps default-src locked to self', () => {
    expect(networkPolicy('https://api.example.test')).toMatch(/^default-src 'self';/);
  });
});
