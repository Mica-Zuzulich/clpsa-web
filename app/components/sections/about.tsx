import { Container } from '~/components/layout/container';
import { CompanyStats } from '~/components/ui/company-stats';
import { PageHero } from '~/components/ui/page-hero';
import { Reveal } from '~/components/ui/reveal';
import { m } from '~/paraglide/messages';

const PHOTO_BASE = '/assets/about/reserva-durazno';

/**
 * Página Empresa: foto grande con el texto "Nosotros" del brochure, las tres
 * cifras animadas y la promesa "en tiempo y forma". No lleva servicios, obras
 * ni clientes.
 */
export function About() {
  return (
    <>
      <PageHero title={m.page_about_title()} image="/assets/obras/cp-la-costa/03.webp" />

      <section aria-labelledby="about-text" className="bg-white py-16 md:py-24">
        <Container className="grid max-w-7xl items-stretch gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal className="h-full">
            <div className="relative h-full">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-brand-700 lg:translate-x-4 lg:translate-y-4"
              />
              <img
                src={`${PHOTO_BASE}-600.webp`}
                srcSet={`${PHOTO_BASE}-600.webp 600w, ${PHOTO_BASE}-900.webp 900w`}
                sizes="(min-width: 1024px) 560px, 100vw"
                alt={m.about_photo_alt()}
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                className="relative h-[26rem] w-full rounded-2xl object-cover object-[50%_55%] sm:h-[32rem] lg:h-full lg:min-h-[32rem]"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center">
            <div aria-hidden className="h-[3px] w-16 bg-brand-500" />
            <h2
              id="about-text"
              className="mt-5 font-display text-sm font-semibold tracking-[0.2em] text-brand-700 uppercase"
            >
              {m.nav_company()}
            </h2>
            <p className="mt-5 text-2xl leading-snug font-extralight text-brand-950 sm:text-3xl">
              {m.about_page_body_1()}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-charcoal">{m.about_page_body_2()}</p>
            <p className="mt-4 text-lg leading-relaxed text-charcoal">{m.about_page_body_3()}</p>
          </Reveal>
        </Container>
      </section>

      {/* El degradé duro pinta, tras cada corte diagonal, el color del bloque vecino. */}
      <div className="bg-gradient-to-b from-white from-50% to-ink-50 to-50%">
        <section className="cut-both bg-brand-950 py-24 md:py-32">
          <Container className="max-w-7xl">
            <Reveal>
              <CompanyStats className="max-w-3xl" />
            </Reveal>
          </Container>
        </section>
      </div>

      <section aria-labelledby="about-promise" className="bg-ink-50 py-16 md:py-24">
        <Container className="max-w-4xl">
          <Reveal className="border-l-[3px] border-brand-500 pl-8">
            <p
              id="about-promise"
              className="font-display text-sm font-semibold tracking-[0.2em] text-brand-700 uppercase"
            >
              {m.about_promise_eyebrow()}
            </p>
            <p className="mt-4 text-3xl leading-tight font-extralight text-brand-950 sm:text-4xl">
              {m.about_promise()}
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
