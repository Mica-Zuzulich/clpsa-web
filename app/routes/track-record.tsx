import { PageShell } from '~/components/layout/page-shell';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { pageMeta } from '~/lib/seo';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/track-record';

export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;

  return pageMeta({
    locale,
    title: m.meta_track_record_title({}, { locale }),
    description: m.meta_track_record_description({}, { locale }),
    path: '/track-record',
  });
}

export default function TrackRecordPage() {
  return <PageShell title={m.page_track_record_title()} body={m.page_track_record_body()} />;
}
