import { Services } from '~/components/sections/services';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/services';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_services_title({}, { locale }),
    description: m.meta_services_description({}, { locale }),
    path: '/services',
  });
}

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <Services />
    </div>
  );
}
