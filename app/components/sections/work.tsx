import { Camera } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { ScrollRow } from '~/components/ui/scroll-row';
import { m } from '~/paraglide/messages';

// TODO(CLPSA): fotos reales de obras (700×400). Subirlas a public/ y listarlas acá,
// p. ej. { src: '/obras/obra-1.jpg', caption: 'Nombre de la obra' }.
// Con la lista vacía se muestran 6 recuadros con el marcador [NOMBRE DE OBRA].
const WORKS: { src: string; caption: string }[] = [];

const PLACEHOLDER_COUNT = 6;

/** Galería centrada: título y carrusel de 3 imágenes horizontales con epígrafe en negrita. */
export function Work() {
  const tiles =
    WORKS.length > 0
      ? WORKS
      : Array.from({ length: PLACEHOLDER_COUNT }, () => ({ src: '', caption: '' }));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 bg-ink-50 py-20 md:py-28"
    >
      <Container className="max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase">
            {m.gallery_eyebrow()}
          </p>
          <h2
            id="projects-heading"
            className="mt-4 text-4xl leading-tight font-extralight text-brand-950 sm:text-5xl"
          >
            {m.gallery_title_light()}{' '}
            <strong className="font-extrabold">{m.gallery_title_strong()}</strong>
          </h2>
        </div>

        <div className="mt-14">
          <ScrollRow arrowsClassName="justify-center text-brand-950">
            {tiles.map((tile, index) => (
              <li
                key={tile.src || index}
                className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/3)]"
              >
                <figure>
                  {tile.src ? (
                    <img
                      src={tile.src}
                      alt={m.work_carousel_slide_alt({ index: index + 1 })}
                      width={700}
                      height={400}
                      loading="lazy"
                      className="aspect-[7/4] w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="flex aspect-[7/4] w-full items-center justify-center bg-brand-900"
                    >
                      <Camera className="h-12 w-12 text-white/25" strokeWidth={1} />
                    </div>
                  )}
                  <figcaption className="mt-4 font-display text-base font-extrabold text-brand-950">
                    {tile.caption || m.work_tile_caption()}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ScrollRow>
        </div>
      </Container>
    </section>
  );
}
