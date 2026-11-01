import { Outlet, useParams } from 'react-router';

import { SiteFooter } from '~/components/layout/site-footer';
import { SiteHeader } from '~/components/layout/site-header';
import { WhatsAppButton } from '~/components/layout/whatsapp-button';
import { isLocale } from '~/lib/i18n/locales';
import { m } from '~/paraglide/messages';

import NotFound from './not-found';

export default function LocaleLayout() {
  const { locale } = useParams();

  // `:locale` matches any first segment, so an unknown one is a 404 rather
  // than a page rendered in the fallback language.
  if (!isLocale(locale)) {
    return <NotFound />;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {m.nav_skip_to_content()}
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
