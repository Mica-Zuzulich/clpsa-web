import { PageShell } from '~/components/layout/page-shell';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/clients';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_clients_title({}, { locale }),
    description: m.meta_clients_description({}, { locale }),
    path: '/clients',
  });
}

export default function ClientsPage() {
  return <PageShell title={m.page_clients_title()} body={m.page_clients_body()} />;
}
