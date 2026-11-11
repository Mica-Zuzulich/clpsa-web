import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { Reveal } from '~/components/ui/reveal';
import { SectionHeading } from '~/components/ui/section-heading';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { m } from '~/paraglide/messages';

/** Banda final del inicio sobre fondo oscuro: un botón a Contacto (el formulario está únicamente allí). */
export function HomeContact() {
  const locale = localeFromPathname(useLocation().pathname);

  return (
    <div className="bg-white">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="cut-top scroll-mt-20 bg-brand-950 pt-28 pb-24 md:pt-36 md:pb-28"
      >
        <Container className="max-w-3xl">
          <Reveal>
            <SectionHeading
              id="contact-heading"
              tone="dark"
              eyebrow={m.contact_eyebrow()}
              strong={m.home_cta_title()}
            />
            <div className="mt-10 text-center">
              <Link to={localizePath('/contact', locale)} className={pillButton('accent')}>
                {m.contact_cta_button()}
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
