import { Contact } from '~/components/sections/contact';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/contact';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_contact_title({}, { locale }),
    description: m.meta_contact_description({}, { locale }),
    path: '/contact',
  });
}

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Contact />
    </div>
  );
}
