import { Route } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { PageHero } from '~/components/ui/page-hero';
import { Reveal } from '~/components/ui/reveal';
import { CATEGORIES, type CategoryId } from '~/lib/taxonomy';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

// Fotos de public/assets/obras/ de cada servicio (ver fotos-uso.md). Ingeniería
// vial no tiene foto propia libre (la única, ruta-6, ya está en el inicio): lleva un panel con ícono.
const PHOTOS: Partial<Record<CategoryId, string>> = {
  architecture: '/assets/obras/hosp-tetamanti/02.webp',
  restoration: '/assets/obras/instituto-unzue/01.webp',
  hydraulic: '/assets/obras/imp-y-eb-monte-hermoso/03.webp',
  'public-spaces': '/assets/obras/reserva-el-durazno/02.webp',
  'real-estate': '/assets/obras/edif-nunez/03.webp',
};

/**
 * Página Servicios: los 6 servicios del brochure en bloques que alternan la
 * foto a izquierda y derecha, con la descripción completa y un ancla (#<id>)
 * por servicio para el menú. Sin listas de obras: están en Obras y Antecedentes.
 */
export function Services() {
  return (
    <>
      <PageHero
        title={`${m.services_title_light()} ${m.services_title_strong()}`}
        image="/assets/obras/hosp-paroissien/02.webp"
      />

      <div>
        {CATEGORIES.map((category, index) => {
          const Icon = category.icon;
          const photo = PHOTOS[category.id];
          const reversed = index % 2 === 1;

          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`service-${category.id}`}
              className={cn(
                'scroll-mt-24 py-16 md:py-24',
                index % 2 === 0 ? 'bg-white' : 'bg-ink-50'
              )}
            >
              <Container
                className={cn(
                  'grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16',
                  reversed && 'lg:[&>*:first-child]:order-2'
                )}
              >
                <Reveal>
                  {photo ? (
                    <img
                      src={photo}
                      alt=""
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="flex aspect-[4/3] w-full items-center justify-center bg-brand-950"
                    >
                      <Route className="h-24 w-24 text-brand-500" strokeWidth={1} />
                    </div>
                  )}
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-500 text-white">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span
                      aria-hidden
                      className="font-display text-4xl font-extrabold text-brand-500/40"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2
                    id={`service-${category.id}`}
                    className="mt-5 text-3xl font-extrabold text-brand-950 sm:text-4xl"
                  >
                    {category.label()}
                  </h2>
                  <div aria-hidden className="mt-4 h-[3px] w-16 bg-brand-500" />
                  <p className="mt-5 text-lg leading-relaxed text-charcoal">
                    {category.description()}
                  </p>
                </Reveal>
              </Container>
            </section>
          );
        })}
      </div>
    </>
  );
}
