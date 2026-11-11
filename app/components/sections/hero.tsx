import { ChevronDown } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { ImageCarousel } from '~/components/sections/image-carousel';
import { pillButton } from '~/components/ui/button';
import { CompanyStats } from '~/components/ui/company-stats';
import { m } from '~/paraglide/messages';

/** Hero a pantalla completa: fondo oscuro, texto centrado en trazo fino y botón redondeado. */
export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[640px] items-center justify-center overflow-hidden bg-black pt-32 pb-24 md:h-screen"
    >
      <ImageCarousel />
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75"
      />

      <Container className="relative z-10 text-center">
        <p className="font-display text-lg text-white md:text-xl">{m.hero_eyebrow()}</p>
        <h1
          id="hero-heading"
          className="mx-auto mt-4 max-w-5xl text-[2.5rem] leading-[1.15] font-extralight text-white sm:text-6xl md:text-7xl"
        >
          <strong className="font-extrabold">{m.hero_title_strong_1()}</strong>{' '}
          {m.hero_title_light()}{' '}
          <strong className="font-extrabold">{m.hero_title_strong_2()}</strong>
        </h1>
        <a href="#about" className={`${pillButton('accent')} mt-10`}>
          {m.hero_cta_secondary()}
        </a>
        <CompanyStats className="mt-12 max-w-3xl" />
      </Container>

      <a
        href="#about"
        aria-label={m.hero_scroll_down()}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/90 transition-colors hover:text-brand-500"
      >
        <ChevronDown
          className="h-9 w-9 animate-bounce motion-reduce:animate-none"
          strokeWidth={1.25}
          aria-hidden
        />
      </a>
    </section>
  );
}
