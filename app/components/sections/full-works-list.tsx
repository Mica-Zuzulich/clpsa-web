import { ChevronDown } from 'lucide-react';

import { Container } from '~/components/layout/container';
import {
  FULL_LIST,
  FULL_LIST_CATEGORY_IDS,
  OWN_CLIENT,
  type FullListCategoryId,
  type FullListEntry,
} from '~/lib/obras-completas';
import { categoryLabel } from '~/lib/taxonomy';
import { m } from '~/paraglide/messages';

const categoryTitle = (id: FullListCategoryId) =>
  id === 'installations' ? m.full_list_category_installations() : categoryLabel(id);

/** Más recientes primero; las obras sin año van al final del rubro. El año no se muestra. */
const byYearDesc = (a: FullListEntry, b: FullListEntry) => (b.year ?? 0) - (a.year ?? 0);

/** Listado completo de obras: un desplegable (<details>, sin JS) por rubro, cerrado por defecto. */
export function FullWorksList() {
  const groups = FULL_LIST_CATEGORY_IDS.map((id) => ({
    id,
    entries: FULL_LIST.filter((entry) => entry.category === id).sort(byYearDesc),
  })).filter((group) => group.entries.length > 0);

  return (
    <section aria-labelledby="full-list-title" className="bg-ink-50 py-16 md:py-24">
      <Container className="max-w-5xl">
        <h2
          id="full-list-title"
          className="font-display text-3xl font-extrabold text-brand-950 sm:text-4xl"
        >
          {m.full_list_title()}
        </h2>
        <p className="mt-4 max-w-3xl text-charcoal">{m.full_list_intro()}</p>

        <div className="mt-10 border-t border-brand-950/15">
          {groups.map(({ id, entries }) => (
            <details key={id} className="group border-b border-brand-950/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-brand-950 marker:hidden hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl font-bold sm:text-2xl">
                  {categoryTitle(id)}
                </span>
                <span className="flex shrink-0 items-center gap-3 text-sm font-semibold text-ink-700">
                  {entries.length === 1
                    ? m.full_list_count_one()
                    : m.full_list_count_other({ count: entries.length })}
                  <ChevronDown
                    aria-hidden
                    className="h-5 w-5 transition-transform group-open:rotate-180"
                  />
                </span>
              </summary>
              <ul className="divide-y divide-brand-950/10 pb-4">
                {entries.map((entry) => (
                  <li
                    key={`${entry.name}|${entry.place}|${entry.client}`}
                    className="py-3 pr-2 sm:py-4"
                  >
                    <p className="font-semibold text-brand-950">{entry.name}</p>
                    <p className="mt-1 text-sm text-ink-700">
                      {entry.place}
                      {' · '}
                      {entry.client === OWN_CLIENT ? m.full_list_own_client() : entry.client}
                    </p>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
