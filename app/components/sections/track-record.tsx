import { useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';

import { Container } from '~/components/layout/container';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { CATEGORIES, categoryLabel, isCategoryId, type CategoryId } from '~/lib/taxonomy';
import { TRACK_RECORD, type TrackRecordEntry } from '~/lib/track-record';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

type Filter = 'all' | CategoryId;

function Row({ entry, workPath }: { entry: TrackRecordEntry; workPath: string }) {
  const detail = [entry.place, entry.year].filter(Boolean).join(', ');

  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-brand-950/15 py-4">
      <div className="min-w-0 flex-1 basis-80">
        <p className="font-display text-lg font-bold text-brand-950">{entry.name}</p>
        {detail ? <p className="mt-0.5 text-sm text-charcoal">{detail}</p> : null}
      </div>
      {entry.obraSlug ? (
        <Link
          to={`${workPath}?obra=${entry.obraSlug}`}
          aria-label={m.track_view_work_label({ name: entry.name })}
          className="font-display text-sm font-bold tracking-wider text-brand-500 uppercase underline-offset-4 hover:underline"
        >
          {m.track_view_work()}
        </Link>
      ) : null}
    </li>
  );
}

/** Registro escrito de obras, agrupado por servicio y filtrable (?cat=<id>). */
export function TrackRecord() {
  const locale = localeFromPathname(useLocation().pathname);
  const [searchParams, setSearchParams] = useSearchParams();

  // Hasta hidratar se muestra "todos", así el HTML prerenderizado y el primer render coinciden.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const cat = searchParams.get('cat');
  const filter: Filter = hydrated && isCategoryId(cat) ? cat : 'all';

  const select = (next: Filter) => {
    setSearchParams(next === 'all' ? {} : { cat: next }, {
      replace: true,
      preventScrollReset: true,
    });
  };

  const groups = CATEGORIES.filter((c) => filter === 'all' || c.id === filter).map((c) => ({
    category: c,
    entries: TRACK_RECORD.filter((entry) => entry.category === c.id),
  }));
  const total = groups.reduce((sum, g) => sum + g.entries.length, 0);
  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: m.track_filter_all() },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label() })),
  ];
  const workPath = localizePath('/work', locale);

  return (
    <>
      <section className="bg-brand-950 pt-36 pb-16 text-white md:pt-44">
        <Container className="max-w-7xl">
          <div aria-hidden className="h-[3px] w-16 bg-brand-500" />
          <h1 className="mt-5 text-4xl font-extralight sm:text-5xl md:text-6xl">
            <strong className="font-extrabold">{m.page_track_record_title()}</strong>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85">
            {m.page_track_record_body()}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="max-w-5xl">
          <div
            role="group"
            aria-label={m.track_filter_label()}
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
              {m.track_results({ count: total })}
            </p>
          </div>

          <div className="mt-12 space-y-14">
            {groups.map(({ category, entries }) => (
              <section key={category.id} aria-labelledby={`track-${category.id}`}>
                <h2
                  id={`track-${category.id}`}
                  className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase"
                >
                  {categoryLabel(category.id)}
                </h2>
                <ul aria-label={m.track_list_label({ category: categoryLabel(category.id) })}>
                  {entries.map((entry) => (
                    <Row key={entry.name} entry={entry} workPath={workPath} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
