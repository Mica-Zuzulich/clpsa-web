import { About } from '~/components/sections/about';
import { Clients } from '~/components/sections/clients';
import { Contact } from '~/components/sections/contact';
import { Hero } from '~/components/sections/hero';
import { Obras } from '~/components/sections/obras';
import { Services } from '~/components/sections/services';
import { JsonLd } from '~/components/seo/json-ld';
import { env, hasContactEmail } from '~/lib/env';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { organizationSchema, pageMeta, websiteSchema } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/home';

export function meta({ params }: Route.MetaArgs) {
  // `meta` runs outside the component tree, so the locale is passed to each
  // message explicitly rather than relying on the ambient one.
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_home_title({}, { locale }),
    description: m.meta_home_description({}, { locale }),
  });
}

export default function Home({ params }: Route.ComponentProps) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;
  const description = m.meta_home_description({}, { locale });

  return (
    <>
      <JsonLd
        schema={organizationSchema({
          locale,
          description,
          email: hasContactEmail ? env.VITE_CONTACT_EMAIL : undefined,
        })}
      />
      <JsonLd schema={websiteSchema(locale)} />
      <Hero />
      <About />
      <Obras />
      <Services />
      <Clients />
      <Contact />
    </>
  );
}
