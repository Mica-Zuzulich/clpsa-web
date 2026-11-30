import { useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';

import { Container } from '~/components/layout/container';
import { FullWorksList } from '~/components/sections/full-works-list';
import { Reveal } from '~/components/ui/reveal';
import { PageHero } from '~/components/ui/page-hero';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { CATEGORIES, categoryLabel, isCategoryId, type CategoryId } from '~/lib/taxonomy';
import { TRACK_RECORD, type TrackRecordEntry } from '~/lib/track-record';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

type Filter = 'all' | CategoryId;

function Row({ entry, workPath }: { entry: TrackRecordEntry; workPath: string }) {
  return (
    <li className="group grid grid-cols-[5.5rem_1fr] transition-colors hover:bg-ink-50 sm:grid-cols-[8rem_1fr]">
      <p
        className={cn(
          'py-5 pr-5 text-right font-display leading-none font-extrabold sm:py-6 sm:pr-8',
          entry.year
            ? 'text-2xl text-brand-500 sm:text-5xl'
            : 'text-2xl text-brand-500/40 sm:text-3xl'
        )}
      >
        {entry.year ?? <span aria-hidden>—</span>}
      </p>
      <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-l-2 border-brand-500/30 py-5 pl-5 transition-colors group-hover:border-brand-500 sm:py-6 sm:pl-8">
        <span
          aria-hidden
          className="absolute top-7 -left-[7px] h-3 w-3 rotate-45 bg-brand-500 transition-transform group-hover:scale-125 sm:top-8"
        />
        <div className="min-w-0 flex-1 basis-72">
          <p className="font-display text-lg font-bold text-brand-950 sm:text-xl">{entry.name}</p>
          {entry.place ? <p className="mt-1 text-sm text-charcoal">{entry.place}</p> : null}
        </div>
        {entry.obraSlug ? (
          <Link
            to={`${workPath}?obra=${entry.obraSlug}`}
            aria-label={m.track_view_work_label({ name: entry.name })}
            className="font-display text-sm font-bold tracking-wider text-brand-700 uppercase underline-offset-4 hover:underline"
          >
            {m.track_view_work()}
          </Link>
        ) : null}
      </div>
    </li>
  );
}

/** Más recientes primero; las obras sin año (el brochure no lo indica) van al final del grupo. */
const byYearDesc = (a: TrackRecordEntry, b: TrackRecordEntry) => (b.year ?? 0) - (a.year ?? 0);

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
    entries: TRACK_RECORD.filter((entry) => entry.category === c.id).sort(byYearDesc),
  }));
  const total = groups.reduce((sum, g) => sum + g.entries.length, 0);
  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: m.track_filter_all() },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label() })),
  ];
  const workPath = localizePath('/work', locale);

  return (
    <>
      <PageHero
        title={m.page_track_record_title()}
        subtitle={m.page_track_record_body()}
        image="/assets/obras/cp-madariaga/03.webp"
      />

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

          <div className="mt-14 space-y-16">
            {groups.map(({ category, entries }) => (
              <section key={category.id} aria-labelledby={`track-${category.id}`}>
                <Reveal>
                  <div className="flex items-center gap-5 bg-brand-950 px-6 py-5 text-white">
                    <span aria-hidden className="h-10 w-[3px] shrink-0 bg-brand-500" />
                    <h2
                      id={`track-${category.id}`}
                      className="font-display text-2xl font-extrabold sm:text-3xl"
                    >
                      {categoryLabel(category.id)}
                    </h2>
                  </div>
                </Reveal>
                <ul
                  aria-label={m.track_list_label({ category: categoryLabel(category.id) })}
                  className="divide-y divide-brand-950/10 border-b border-brand-950/10"
                >
                  {entries.map((entry) => (
                    <Row key={entry.name} entry={entry} workPath={workPath} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <FullWorksList />
    </>
  );
}
