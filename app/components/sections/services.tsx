import { Container } from '~/components/layout/container';
import { CATEGORIES, type CategoryId } from '~/lib/taxonomy';
import { m } from '~/paraglide/messages';

// Fotos de public/assets/obras/ que ilustran cada categoría.
const PHOTOS: Record<CategoryId, string> = {
  architecture: '/assets/obras/caps-la-rotonda/04.webp',
  restoration: '/assets/obras/obras-viejas-emblematicas/01.webp',
  hydraulic: '/assets/obras/imp-y-eb-monte-hermoso/01.webp',
  road: '/assets/obras/obras-viejas-emblematicas/04.webp',
  'public-spaces': '/assets/obras/reserva-el-durazno/04.webp',
  'real-estate': '/assets/obras/edif-nunez/04.webp',
};

/** Los 6 servicios del brochure como tarjetas con foto. */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-white py-20 md:py-28"
    >
      <Container className="max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase">
            {m.services_eyebrow()}
          </p>
          <h2
            id="services-heading"
            className="mt-4 text-4xl leading-tight font-extralight text-brand-950 sm:text-5xl"
          >
            {m.services_title_light()}{' '}
            <strong className="font-extrabold">{m.services_title_strong()}</strong>
          </h2>
        </div>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <li key={category.id} id={category.id} className="scroll-mt-28 bg-ink-50">
              <img
                src={PHOTOS[category.id]}
                alt=""
                width={800}
                height={450}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-display text-lg font-extrabold text-brand-950">
                  {category.label()}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal">
                  {category.description()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
