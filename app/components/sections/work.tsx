import { useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';

import { Container } from '~/components/layout/container';
import { Gallery } from '~/components/sections/obra-gallery';
import { pillButton } from '~/components/ui/button';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { obraPhoto, OBRAS, type Obra } from '~/lib/obras';
import { CATEGORIES, categoryLabel, isCategoryId, type CategoryId } from '~/lib/taxonomy';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

type Filter = 'all' | CategoryId;

/** Por debajo de esta cantidad la página avisa que el listado completo está en Antecedentes. */
const FEW_RESULTS = 3;

function Card({ obra, onOpen }: { obra: Obra; onOpen: () => void }) {
  const detail = [obra.place, obra.year].filter(Boolean).join(', ');

  return (
    <button
      type="button"
      onClick={onOpen}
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
      <p className="mt-5 font-display text-xs font-semibold tracking-[0.2em] text-brand-500 uppercase">
        {obra.categories.map(categoryLabel).join(' · ')}
      </p>
      <h3 className="mt-1 font-display text-lg font-extrabold text-brand-950 transition-colors group-hover:text-brand-500">
        {obra.name}
      </h3>
      {detail ? <p className="mt-1 text-sm text-charcoal">{detail}</p> : null}
    </button>
  );
}

/** Portfolio visual: solo obras con fotos, filtrable por categoría (?cat=<id>) y con galería. */
export function Work() {
  const locale = localeFromPathname(useLocation().pathname);
  const [searchParams, setSearchParams] = useSearchParams();

  // El filtro viene de la URL (?cat=...), que usa el menú. Hasta hidratar se
  // muestra "todas", así el HTML prerenderizado y el primer render coinciden.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const cat = searchParams.get('cat');
  const filter: Filter = hydrated && isCategoryId(cat) ? cat : 'all';

  // La galería abierta también vive en la URL (?obra=<slug>), que usan el menú y Antecedentes.
  const obraParam = searchParams.get('obra');
  const selected = hydrated ? (OBRAS.find((o) => o.slug === obraParam) ?? null) : null;

  const update = (cat: Filter, obra: string | null) => {
    const next: Record<string, string> = {};
    if (cat !== 'all') next.cat = cat;
    if (obra) next.obra = obra;
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };
  const select = (next: Filter) => update(next, null);

  const obras = filter === 'all' ? OBRAS : OBRAS.filter((o) => o.categories.includes(filter));
  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: m.work_filter_all() },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label() })),
  ];
  const trackRecord =
    localizePath('/track-record', locale) + (filter === 'all' ? '' : `?cat=${filter}`);

  return (
    <>
      <section className="bg-brand-950 pt-36 pb-16 text-white md:pt-44">
        <Container className="max-w-7xl">
          <div aria-hidden className="h-[3px] w-16 bg-brand-500" />
          <h1 className="mt-5 text-4xl font-extralight sm:text-5xl md:text-6xl">
            <strong className="font-extrabold">{m.page_work_title()}</strong>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85">
            {m.page_work_body()}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="max-w-7xl">
          <div
            role="group"
            aria-label={m.work_filter_label()}
            className="flex flex-wrap items-center gap-3"
          >
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => select(id)}
                className={cn(
                  'rounded-full border px-5 py-2.5 font-display text-[13px] font-bold tracking-wider uppercase transition-colors',
                  filter === id
                    ? 'border-brand-500 bg-brand-500 text-brand-950'
                    : 'border-brand-950/30 text-brand-950 hover:border-brand-500 hover:text-brand-500'
                )}
              >
                {label}
              </button>
            ))}
            <p role="status" className="sr-only">
              {m.work_results({ count: obras.length })}
            </p>
          </div>

          {obras.length > 0 ? (
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {obras.map((obra) => (
                <li key={obra.slug}>
                  <Card obra={obra} onOpen={() => update(filter, obra.slug)} />
                </li>
              ))}
            </ul>
          ) : null}

          {obras.length < FEW_RESULTS ? (
            <div className="mt-12 flex flex-col items-start gap-5 border-l-[3px] border-brand-500 bg-ink-50 p-6">
              <p className="max-w-2xl text-charcoal">
                {obras.length === 0 ? m.work_none_notice() : m.work_few_notice()}
              </p>
              <Link to={trackRecord} className={pillButton('accent')}>
                {m.work_see_track_record()}
              </Link>
            </div>
          ) : null}
        </Container>
      </section>

      {selected ? (
        <Gallery key={selected.slug} obra={selected} onClose={() => update(filter, null)} />
      ) : null}
    </>
  );
}
