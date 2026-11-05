import { useState } from 'react';
import { Link, useLocation } from 'react-router';

import { Gallery } from '~/components/sections/obra-gallery';
import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { CountUp } from '~/components/ui/count-up';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { FEATURED_OBRAS, obraPhoto, type FeaturedObra } from '~/lib/obras';
import { m } from '~/paraglide/messages';

function Counter({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-4 py-2 text-center">
      <p className="font-display text-5xl font-extrabold text-white sm:text-6xl">
        <CountUp value={value} />
      </p>
      <p className="mt-2 text-sm tracking-wide text-white/75">{label}</p>
    </div>
  );
}

/** Contadores + grilla de obras destacadas (foto y nombre); al hacer clic se abre su galería. */
export function Obras() {
  const locale = localeFromPathname(useLocation().pathname);
  const [selected, setSelected] = useState<FeaturedObra | null>(null);

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20">
      <div className="bg-brand-950 py-14">
        <Container className="max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Counter value={m.stat_years_value()} label={m.stat_years_label()} />
            <Counter value={m.stat_works_value()} label={m.stat_works_label()} />
            <Counter value={m.stat_sqm_value()} label={m.stat_sqm_label()} />
            <Counter value={m.stat_pipe_value()} label={m.stat_pipe_label()} />
          </div>
        </Container>
      </div>

      <div className="bg-ink-50 py-20 md:py-28">
        <Container className="max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase">
              {m.obras_eyebrow()}
            </p>
            <h2
              id="work-heading"
              className="mt-4 text-4xl leading-tight font-extralight text-brand-950 sm:text-5xl"
            >
              {m.obras_title_light()}{' '}
              <strong className="font-extrabold">{m.obras_title_strong()}</strong>
            </h2>
          </div>

          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_OBRAS.map((obra) => (
              <li key={obra.slug}>
                <button
                  type="button"
                  onClick={() => setSelected(obra)}
                  aria-label={m.gallery_open_label({ name: obra.name })}
                  className="group block w-full text-left"
                >
                  <div className="overflow-hidden bg-brand-900">
                    <img
                      src={obraPhoto(obra.slug, obra.cover)}
                      alt=""
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-brand-950 transition-colors group-hover:text-brand-500">
                    {obra.name}
                  </h3>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-14 text-center">
            <Link to={localizePath('/work', locale)} className={pillButton('accent')}>
              {m.obras_cta()}
            </Link>
          </div>
        </Container>
      </div>

      {selected ? (
        <Gallery key={selected.slug} obra={selected} onClose={() => setSelected(null)} />
      ) : null}
    </section>
  );
}
