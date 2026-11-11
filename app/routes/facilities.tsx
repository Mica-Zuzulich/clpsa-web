import { Facilities } from '~/components/sections/facilities';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/facilities';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_facilities_title({}, { locale }),
    description: m.meta_facilities_description({}, { locale }),
    path: '/facilities',
  });
}

export default function FacilitiesPage() {
  return <Facilities />;
}
