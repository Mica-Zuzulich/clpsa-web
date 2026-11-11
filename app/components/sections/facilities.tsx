import { Mail, MapPin, Phone } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { PageHero } from '~/components/ui/page-hero';
import { env, hasContactEmail, hasContactPhone } from '~/lib/env';
import { m } from '~/paraglide/messages';

/**
 * Instalaciones: por ahora solo hay datos confirmados de la dirección y el
 * contacto (datos-cliente.md). Cuando el cliente pase superficie, talleres,
 * obrador o depósitos, se suman como fichas nuevas debajo de la dirección.
 */
export function Facilities() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.footer_office_address())}`;

  return (
    <>
      <PageHero
        title={m.page_facilities_title()}
        subtitle={m.page_facilities_body()}
        image="/assets/obras/cp-la-costa/04.webp"
      />

      <section aria-labelledby="facilities-address" className="bg-white py-16 md:py-24">
        <Container className="max-w-5xl">
          <h2
            id="facilities-address"
            className="font-display text-sm font-semibold tracking-[0.2em] text-brand-700 uppercase"
          >
            {m.footer_office_heading()}
          </h2>
          <ul className="mt-6 space-y-4 border-t border-brand-950/20 pt-6 text-brand-950">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
              <div>
                <p className="font-display text-xl font-bold">{m.footer_office_address()}</p>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-brand-500 underline-offset-4 hover:underline"
                >
                  {m.facilities_map_link()}
                </a>
              </div>
            </li>
            {hasContactPhone ? (
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                <span className="sr-only">{m.topbar_phone_label()}: </span>
                <a href={`tel:${env.VITE_CONTACT_PHONE.replace(/[^+\d]/g, '')}`}>
                  {env.VITE_CONTACT_PHONE}
                </a>
              </li>
            ) : null}
            {hasContactEmail ? (
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                <span className="sr-only">{m.topbar_email_label()}: </span>
                <a href={`mailto:${env.VITE_CONTACT_EMAIL}`}>{env.VITE_CONTACT_EMAIL}</a>
              </li>
            ) : null}
          </ul>
        </Container>
      </section>
    </>
  );
}
