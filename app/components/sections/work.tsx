import { useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';

import { Container } from '~/components/layout/container';
import { PageHero } from '~/components/ui/page-hero';
import { Gallery } from '~/components/sections/obra-gallery';
import { pillButton } from '~/components/ui/button';
import { Reveal } from '~/components/ui/reveal';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { obraPhoto, OBRAS, type Obra } from '~/lib/obras';
import { CATEGORIES, categoryLabel, isCategoryId, type CategoryId } from '~/lib/taxonomy';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

type Filter = 'all' | CategoryId;

/** Por debajo de esta cantidad la página avisa que el listado completo está en Antecedentes. */
const FEW_RESULTS = 3;

function Card({ obra, onOpen }: { obra: Obra; onOpen: () => void }) {
  const detail = [obra.place, obra.year].filter(Boolean).join(' · ');

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={m.gallery_open_label({ name: obra.name })}
      className={cn('group relative block h-full w-full overflow-hidden bg-brand-950 text-left')}
    >
      <span className="card-zoom absolute inset-0">
        <img
          src={obraPhoto(obra.slug, obra.cover)}
          alt=""
          width={800}
          height={600}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </span>
      <span aria-hidden className="photo-overlay absolute inset-0" />
      <span className="absolute top-4 left-4 bg-brand-700 px-3 py-1 font-display text-[11px] font-bold tracking-wider text-white uppercase">
        {obra.categories.map(categoryLabel).join(' · ')}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-5 text-white">
        <span className="block font-display text-lg font-extrabold">{obra.name}</span>
        {detail ? <span className="mt-1 block text-sm text-white/85">{detail}</span> : null}
      </span>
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
      <PageHero title={m.page_work_title()} image="/assets/obras/reserva-el-durazno/03.webp" />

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
            <ul className="mt-12 grid auto-rows-[17rem] gap-5 sm:grid-cols-2 sm:auto-rows-[19rem] lg:grid-cols-3">
              {obras.map((obra, index) => (
                <li
                  key={obra.slug}
                  className={cn(index % 5 === 0 && obras.length > 2 && 'lg:col-span-2')}
                >
                  <Reveal className="h-full" delay={(index % 3) * 0.08}>
                    <Card obra={obra} onOpen={() => update(filter, obra.slug)} />
                  </Reveal>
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
