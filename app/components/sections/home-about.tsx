import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { Reveal } from '~/components/ui/reveal';
import { SectionHeading } from '~/components/ui/section-heading';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { m } from '~/paraglide/messages';

const BASE = '/assets/home-about';
const FRAME = 'aspect-[4/3] w-full rounded-2xl object-cover shadow-md ring-1 ring-brand-700/10';

/** Adelanto del inicio: "Somos CLP" con foto grande, 3 frases del brochure y botón a Empresa. */
export function HomeAbout() {
  const locale = localeFromPathname(useLocation().pathname);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-white py-20 md:py-28"
    >
      <Container className="grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:order-1 lg:grid-cols-1 lg:gap-6">
          <img
            src={`${BASE}/obra-pavimentadora-800.webp`}
            srcSet={`${BASE}/obra-pavimentadora-800.webp 800w, ${BASE}/obra-pavimentadora-1200.webp 1200w`}
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
            alt={m.about_photo_paver_alt()}
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
            className={`${FRAME} object-[45%_50%]`}
          />
          <img
            src={`${BASE}/obra-planta-640.webp`}
            srcSet={`${BASE}/obra-planta-640.webp 640w, ${BASE}/obra-planta-960.webp 960w`}
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
            alt={m.about_photo_plant_alt()}
            width={960}
            height={720}
            loading="lazy"
            decoding="async"
            className={`${FRAME} object-[35%_40%]`}
          />
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <SectionHeading
            id="about-heading"
            align="left"
            eyebrow={m.about_eyebrow()}
            light={m.about_title_1()}
            strong={`${m.about_title_2()} ${m.about_title_3()}`}
          />
          <p className="mt-6 text-lg leading-relaxed text-charcoal">{m.about_preview_body()}</p>
          <Link to={localizePath('/about', locale)} className={`${pillButton('accent')} mt-8`}>
            {m.about_cta()}
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
