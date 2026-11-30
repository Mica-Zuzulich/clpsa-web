import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { Reveal } from '~/components/ui/reveal';
import { SectionHeading } from '~/components/ui/section-heading';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { FEATURED_OBRAS, obraPhoto, type FeaturedObra } from '~/lib/obras';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

function ObraCard({
  obra,
  href,
  big = false,
}: {
  obra: FeaturedObra;
  href: string;
  big?: boolean;
}) {
  const detail = [obra.place, obra.year].filter(Boolean).join(' · ');

  return (
    <Link
      to={href}
      aria-label={m.gallery_open_label({ name: obra.name })}
      className={cn(
        'group relative block overflow-hidden bg-brand-900',
        big ? 'aspect-[4/3] md:aspect-[21/9]' : 'aspect-[4/3]'
      )}
    >
      <span className="card-zoom absolute inset-0">
        <img
          src={obraPhoto(obra.slug, obra.cover)}
          alt=""
          width={big ? 1600 : 800}
          height={big ? 686 : 600}
          loading="lazy"
          className={cn('h-full w-full object-cover', big && 'object-[50%_65%]')}
        />
      </span>
      <span aria-hidden className="photo-overlay absolute inset-0" />
      <span className="absolute inset-x-0 bottom-0 p-6 text-white">
        {detail ? (
          <span className="block font-display text-sm font-semibold tracking-wider text-brand-300 uppercase">
            {detail}
          </span>
        ) : null}
        <span
          className={cn(
            'mt-1 block font-display font-extrabold',
            big ? 'text-2xl md:text-4xl' : 'text-lg'
          )}
        >
          {obra.name}
        </span>
      </span>
    </Link>
  );
}

/** Adelanto del inicio: una obra grande y tres chicas (nombre, lugar y año) que abren su galería en Obras, y botón "Ver todas". */
export function HomeObras() {
  const locale = localeFromPathname(useLocation().pathname);
  const workPath = localizePath('/work', locale);
  const [big, ...small] = FEATURED_OBRAS;

  return (
    // El degradé duro del fondo pinta, tras cada corte diagonal, el color del bloque vecino.
    <div className="bg-gradient-to-b from-ink-50 from-50% to-white to-50%">
      <section
        id="work"
        aria-labelledby="work-heading"
        className="cut-both scroll-mt-20 bg-brand-950 py-24 md:py-32"
      >
        <Container className="max-w-7xl">
          <Reveal>
            <SectionHeading
              id="work-heading"
              tone="dark"
              eyebrow={m.obras_eyebrow()}
              light={m.obras_title_light()}
              strong={m.obras_title_strong()}
            />
          </Reveal>

          <div className="mt-14 space-y-6">
            {big ? (
              <Reveal>
                <ObraCard big obra={big} href={`${workPath}?obra=${big.slug}`} />
              </Reveal>
            ) : null}
            <ul className="grid gap-6 sm:grid-cols-3">
              {small.map((obra, index) => (
                <li key={obra.slug}>
                  <Reveal delay={index * 0.1}>
                    <ObraCard obra={obra} href={`${workPath}?obra=${obra.slug}`} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 text-center">
            <Link to={workPath} className={pillButton('accent')}>
              {m.obras_cta()}
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
