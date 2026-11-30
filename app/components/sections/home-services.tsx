import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { Reveal } from '~/components/ui/reveal';
import { SectionHeading } from '~/components/ui/section-heading';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { CATEGORIES, type CategoryId } from '~/lib/taxonomy';
import { m } from '~/paraglide/messages';

// Fotos de public/assets/obras/ de cada servicio en el inicio (el ícono viene de la taxonomía).
const PHOTOS: Record<CategoryId, string> = {
  architecture: '/assets/servicios/arquitectura-inicio.webp',
  restoration: '/assets/obras/hotel-provincial/01.webp',
  hydraulic: '/assets/obras/imp-y-eb-monte-hermoso/01.webp',
  road: '/assets/obras/ruta-6/01.webp',
  'public-spaces': '/assets/obras/reserva-el-durazno/04.webp',
  'real-estate': '/assets/servicios/desarrollos-inmobiliarios-edificio.webp',
};

/** Adelanto del inicio: los 6 servicios con foto, ícono y título (sin descripción) y botón a Servicios. */
export function HomeServices() {
  const locale = localeFromPathname(useLocation().pathname);
  const servicesPath = localizePath('/services', locale);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-ink-50 py-20 md:py-28"
    >
      <Container className="max-w-7xl">
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow={m.services_eyebrow()}
            light={m.services_title_light()}
            strong={m.services_title_strong()}
          />
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <li key={category.id}>
                <Reveal delay={(index % 3) * 0.1}>
                  <Link
                    to={`${servicesPath}#${category.id}`}
                    className="group relative block aspect-[4/3] overflow-hidden bg-brand-950"
                  >
                    <span className="card-zoom absolute inset-0">
                      <img
                        src={PHOTOS[category.id]}
                        alt=""
                        width={800}
                        height={600}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span aria-hidden className="photo-overlay absolute inset-0" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-6 text-white">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-500">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <h3 className="font-display text-xl font-extrabold">{category.label()}</h3>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 text-center">
          <Link to={servicesPath} className={pillButton('accent')}>
            {m.services_cta()}
          </Link>
        </div>
      </Container>
    </section>
  );
}
