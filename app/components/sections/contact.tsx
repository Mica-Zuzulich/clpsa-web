import { AtSign, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { PageHero } from '~/components/ui/page-hero';
import { ContactForm } from '~/components/sections/contact-form';
import { env, hasContactEmail, hasContactPhone, hasWhatsAppNumber } from '~/lib/env';
import { m } from '~/paraglide/messages';

const LINK = 'transition-colors hover:text-brand-500';

/** "@usuario" a partir de la URL de Instagram configurada. */
function instagramHandle(url: string) {
  const handle = url.split('/').filter(Boolean).pop();
  return handle ? `@${handle}` : url;
}

/** Página Contacto: el único lugar con formulario, más los datos completos (solo los que están configurados: nunca marcadores). */
export function Contact() {
  return (
    <>
      <PageHero
        title={m.contact_title()}
        subtitle={m.contact_subtitle()}
        image="/assets/obras/hosp-tetamanti/01.webp"
      />

      <div className="bg-ink-50 py-16 md:py-24">
        <Container className="grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="max-w-md text-sm text-charcoal">{m.contact_response_note()}</p>
            <h2 className="mt-8 font-display text-sm font-semibold tracking-[0.2em] text-brand-700 uppercase">
              {m.contact_data_heading()}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-brand-950">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <span>
                  <span className="sr-only">{m.contact_address_label()}: </span>
                  {m.footer_office_address()}
                </span>
              </li>
              {hasContactPhone ? (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  <span className="sr-only">{m.contact_phone_label()}: </span>
                  <a href={`tel:${env.VITE_CONTACT_PHONE.replace(/[^+\d]/g, '')}`} className={LINK}>
                    {env.VITE_CONTACT_PHONE}
                  </a>
                </li>
              ) : null}
              {hasWhatsAppNumber ? (
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  <span className="sr-only">{m.contact_whatsapp_label()}: </span>
                  <a
                    href={`https://wa.me/${env.VITE_WHATSAPP_NUMBER}?text=${encodeURIComponent(m.whatsapp_prefill_message())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    {m.contact_whatsapp_label()}
                  </a>
                </li>
              ) : null}
              {hasContactEmail ? (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  <span className="sr-only">{m.contact_email_label()}: </span>
                  <a href={`mailto:${env.VITE_CONTACT_EMAIL}`} className={LINK}>
                    {env.VITE_CONTACT_EMAIL}
                  </a>
                </li>
              ) : null}
              {env.VITE_INSTAGRAM_URL ? (
                <li className="flex items-center gap-3">
                  <AtSign className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  <span className="sr-only">{m.contact_instagram_label()}: </span>
                  <a
                    href={env.VITE_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    {instagramHandle(env.VITE_INSTAGRAM_URL)}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <ContactForm />
        </Container>
      </div>
    </>
  );
}
