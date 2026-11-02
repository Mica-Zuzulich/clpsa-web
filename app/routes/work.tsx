import { Work } from '~/components/sections/work';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/work';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_work_title({}, { locale }),
    description: m.meta_work_description({}, { locale }),
    path: '/work',
  });
}

export default function WorkPage() {
  return (
    <div className="pt-20">
      <Work />
    </div>
  );
}
