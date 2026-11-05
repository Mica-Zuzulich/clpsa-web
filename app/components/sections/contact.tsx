import { Mail, MapPin, Phone } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { ContactForm } from '~/components/sections/contact-form';
import { pillButton } from '~/components/ui/button';
import { env, hasContactEmail, hasContactPhone } from '~/lib/env';
import { m } from '~/paraglide/messages';

const CTA_BACKGROUND = '/assets/obras/caps-la-rotonda/03.webp';

/** Banda de contacto sobre foto con degradé azul, y debajo el formulario. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20">
      <div
        className="relative bg-brand-950 bg-cover bg-center py-24 md:py-32"
        style={{ backgroundImage: `url(${CTA_BACKGROUND})` }}
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(0,90,167,0.85) 10%, rgba(7,30,50,0.85) 100%)',
          }}
        />
        <Container className="relative max-w-3xl text-center">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-white uppercase">
            {m.contact_eyebrow()}
          </p>
          <h2
            id="contact-heading"
            className="mt-4 text-4xl leading-tight font-extralight text-white sm:text-5xl"
          >
            {m.contact_title_light()}{' '}
            <strong className="font-extrabold">{m.contact_title_strong()}</strong>
          </h2>
          <a href="#contact-form" className={`${pillButton('accent')} mt-10`}>
            {m.contact_cta_button()}
          </a>
        </Container>
      </div>

      <div id="contact-form" className="scroll-mt-20 bg-ink-50 py-16 md:py-24">
        <Container className="grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-display text-3xl font-extralight text-brand-950">
              <strong className="font-extrabold">{m.contact_title()}</strong>
            </h3>
            <p className="mt-5 max-w-md text-base text-charcoal">{m.contact_subtitle()}</p>
            <p className="mt-4 max-w-md text-sm text-charcoal">{m.contact_response_note()}</p>
            <ul className="mt-8 space-y-3 text-sm text-brand-950">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <span>
                  <span className="sr-only">{m.contact_address_label()}: </span>
                  {m.footer_office_address()}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                {hasContactPhone ? (
                  <a href={`tel:${env.VITE_CONTACT_PHONE.replace(/[^+\d]/g, '')}`}>
                    {env.VITE_CONTACT_PHONE}
                  </a>
                ) : (
                  env.VITE_CONTACT_PHONE
                )}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                {hasContactEmail ? (
                  <a href={`mailto:${env.VITE_CONTACT_EMAIL}`}>{env.VITE_CONTACT_EMAIL}</a>
                ) : (
                  env.VITE_CONTACT_EMAIL
                )}
              </li>
            </ul>
          </div>
          <ContactForm />
        </Container>
      </div>
    </section>
  );
}
