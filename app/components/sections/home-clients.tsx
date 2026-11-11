import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { Reveal } from '~/components/ui/reveal';
import { SectionHeading } from '~/components/ui/section-heading';
import { PREVIEW_CLIENTS } from '~/lib/clients';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { m } from '~/paraglide/messages';

/** Adelanto del inicio: franja de nombres que se desplaza lento (sin la lista completa) y botón a Clientes. */
export function HomeClients() {
  const locale = localeFromPathname(useLocation().pathname);
  const names = PREVIEW_CLIENTS.map((client) => client.name);

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="scroll-mt-20 bg-white py-20 md:py-28"
    >
      <Container className="max-w-7xl">
        <Reveal>
          <SectionHeading
            id="clients-heading"
            eyebrow={m.clients_eyebrow()}
            light={m.clients_title_light()}
            strong={m.clients_title_strong()}
          />
        </Reveal>
      </Container>

      <div className="mt-14 overflow-hidden border-y border-brand-950/15 bg-ink-50 py-10">
        <ul className="clients-marquee flex w-max items-center gap-14 px-7">
          {[...names, ...names, ...names, ...names].map((name, index) => (
            <li
              key={`${name}-${index}`}
              aria-hidden={index >= names.length || undefined}
              className="flex shrink-0 items-center gap-14 font-display text-2xl font-extralight whitespace-nowrap text-brand-950 sm:text-3xl"
            >
              {name}
              <span aria-hidden className="h-2 w-2 rotate-45 bg-brand-500" />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 text-center">
        <Link to={localizePath('/clients', locale)} className={pillButton('accent')}>
          {m.clients_view_all()}
        </Link>
      </div>
    </section>
  );
}
