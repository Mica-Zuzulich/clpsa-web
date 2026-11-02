import { PageShell } from '~/components/layout/page-shell';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/equipment';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_equipment_title({}, { locale }),
    description: m.meta_equipment_description({}, { locale }),
    path: '/equipment',
  });
}

export default function EquipmentPage() {
  return <PageShell title={m.page_equipment_title()} body={m.page_equipment_body()} />;
}
