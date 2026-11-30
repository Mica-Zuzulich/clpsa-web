import { Container } from '~/components/layout/container';
import { buttonVariants } from '~/components/ui/button';
import { LocaleLink } from '~/components/i18n/locale-link';
import { baseLocale, isLocale } from '~/lib/i18n/locales';
import { m } from '~/paraglide/messages';

import type { Route } from './+types/thanks';

// Página de retorno de Web3Forms: fuera del sitemap y sin indexar.
export function meta({ params }: Route.MetaArgs) {
  const locale = isLocale(params.locale) ? params.locale : baseLocale;
  return [{ title: m.meta_thanks_title({}, { locale }) }, { name: 'robots', content: 'noindex' }];
}

export default function ThanksPage() {
  return (
    <Container className="flex min-h-[60dvh] flex-col items-center justify-center gap-5 pt-40 pb-24 text-center">
      <h1 className="text-3xl font-bold">{m.thanks_title()}</h1>
      <p className="max-w-md text-muted-foreground">{m.thanks_body()}</p>
      <LocaleLink to="/" className={buttonVariants()}>
        {m.not_found_cta()}
      </LocaleLink>
    </Container>
  );
}
