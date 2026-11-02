import { About } from '~/components/sections/about';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/about';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_about_title({}, { locale }),
    description: m.meta_about_description({}, { locale }),
    path: '/about',
  });
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      <About />
    </div>
  );
}
