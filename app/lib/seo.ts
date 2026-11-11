import type { MetaDescriptor } from 'react-router';

import { siteUrl } from './env';
import { baseLocale, locales, type Locale } from './i18n/locales';

const SITE_NAME = 'Construcciones La Plata S.A.';
const OG_IMAGE_PATH = '/og-image.png';

type PageMetaOptions = {
  locale: Locale;
  title: string;
  description: string;
  /** Path within the locale, e.g. '' for the locale home or '/services'. */
  path?: string;
};

function absolute(path: string): string {
  return `${siteUrl}${path}`;
}

/**
 * Builds title, description, canonical, hreflang alternates, and social cards.
 *
 * Every locale advertises every other locale, and `x-default` points at the
 * base locale — Google treats a partial alternate set as a signal to ignore.
 */
export function pageMeta({
  locale,
  title,
  description,
  path = '',
}: PageMetaOptions): MetaDescriptor[] {
  const canonical = absolute(`/${locale}${path}`);
  const ogImage = absolute(OG_IMAGE_PATH);

  // `hrefLang` (camelCase): React Router spreads each descriptor onto a JSX
  // <link>, and React DOM warns on a lowercase `hreflang` prop. The prerendered
  // HTML therefore has `hrefLang="…"`, which is the same attribute (HTML
  // attribute names are case-insensitive).
  const alternates: MetaDescriptor[] = locales.map((alternate) => ({
    tagName: 'link',
    rel: 'alternate',
    hrefLang: alternate,
    href: absolute(`/${alternate}${path}`),
  }));

  return [
    { title },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: canonical },
    ...alternates,
    {
      tagName: 'link',
      rel: 'alternate',
      hrefLang: 'x-default',
      href: absolute(`/${baseLocale}${path}`),
    },

    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: locale === 'es' ? 'es_AR' : 'en_US' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonical },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },

    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
  ];
}

type OrganizationSchemaOptions = {
  locale: Locale;
  description: string;
  email?: string;
};

/**
 * Organization + ProfessionalService, which is what Google expects for an
 * agency rather than the Product schema a SaaS site would use.
 */
export function organizationSchema({ locale, description, email }: OrganizationSchemaOptions) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: absolute(`/${locale}`),
    image: absolute(OG_IMAGE_PATH),
    alternateName: 'CLP',
    description,
    ...(email ? { email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 49 Nº 865',
      addressLocality: 'La Plata',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    knowsLanguage: ['en', 'es'],
    serviceType: ['Construction', 'Remodeling', 'Construction management'],
  };
}

export function websiteSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: absolute(`/${locale}`),
    name: SITE_NAME,
    inLanguage: locale,
    publisher: { '@id': `${siteUrl}/#organization` },
  };
}
