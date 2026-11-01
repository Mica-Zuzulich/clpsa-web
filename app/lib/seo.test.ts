import { describe, expect, it } from 'vitest';

import { locales } from './i18n/locales';
import { organizationSchema, pageMeta } from './seo';

function findLink(meta: ReturnType<typeof pageMeta>, predicate: (tag: never) => boolean) {
  return meta
    .filter((tag) => 'tagName' in tag && tag.tagName === 'link')
    .filter(predicate as never);
}

describe('pageMeta', () => {
  const meta = pageMeta({ locale: 'es', title: 'T', description: 'D' });

  it('sets a canonical pointing at the active locale', () => {
    const canonical = findLink(meta, (tag) => (tag as { rel: string }).rel === 'canonical');
    expect(canonical).toHaveLength(1);
    expect((canonical[0] as unknown as { href: string }).href).toMatch(/\/es$/);
  });

  it('advertises every locale plus x-default', () => {
    const alternates = findLink(meta, (tag) => (tag as { rel: string }).rel === 'alternate');
    expect(alternates).toHaveLength(locales.length + 1);
  });

  // React Router emits descriptor keys verbatim, so a React-style `hrefLang`
  // would reach the HTML uppercased and trip case-sensitive SEO auditors.
  it('uses lowercase hreflang', () => {
    const alternates = findLink(meta, (tag) => (tag as { rel: string }).rel === 'alternate');
    for (const tag of alternates) {
      expect(tag).toHaveProperty('hreflang');
      expect(tag).not.toHaveProperty('hrefLang');
    }
  });

  it('exposes matching og and twitter titles', () => {
    expect(meta).toContainEqual({ property: 'og:title', content: 'T' });
    expect(meta).toContainEqual({ name: 'twitter:title', content: 'T' });
  });
});

describe('organizationSchema', () => {
  it('describes an agency rather than a product', () => {
    const schema = organizationSchema({
      locale: 'en',
      description: 'D',
      email: 'contact@example.com',
    });
    expect(schema['@type']).toEqual(['Organization', 'ProfessionalService']);
    expect(schema.email).toBe('contact@example.com');
  });
});
