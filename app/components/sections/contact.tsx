import { Container } from '~/components/layout/container';
import { ContactForm } from '~/components/sections/contact-form';
import { pillButton } from '~/components/ui/button';
import { m } from '~/paraglide/messages';

// TODO(CLPSA): foto real de fondo (public/).
const CTA_BACKGROUND = '/pexels-alexasfotos-8865050.jpg';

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
          </div>
          <ContactForm />
        </Container>
      </div>
    </section>
  );
}
