import { useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { CountUp } from '~/components/ui/count-up';
import { PageHero } from '~/components/ui/page-hero';
import { clientLogo, PRIVATE_CLIENTS, PUBLIC_CLIENTS, type Client } from '~/lib/clients';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

type Filter = 'all' | 'public' | 'private';

function Counter({ value, label, delay }: { value: number; label: string; delay: string }) {
  return (
    <div className="rise-in" style={{ '--rise-delay': delay } as CSSProperties}>
      <p className="font-display text-xs font-semibold tracking-[0.25em] text-white/80 uppercase">
        {label}
      </p>
      <p className="mt-1 font-display text-7xl leading-none font-extrabold text-white sm:text-8xl md:text-9xl">
        <CountUp value={String(value)} />
      </p>
    </div>
  );
}

/** Fila editorial: logo junto al nombre y línea separadora; la foto relacionada aparece con hover (escritorio) o debajo (celular). */
function ClientRow({ client }: { client: Client }) {
  const logo = clientLogo(client);
  return (
    <li className="group relative border-b border-brand-950/20 py-4 md:py-5">
      <div className="flex items-center gap-5 md:gap-8">
        {logo ? (
          <span className="flex h-12 w-20 shrink-0 items-center justify-center sm:h-14 sm:w-28 md:h-16 md:w-36">
            <img
              src={logo}
              alt=""
              loading="lazy"
              className="max-h-full max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            />
          </span>
        ) : null}
        <p className="font-display text-lg leading-snug font-light text-brand-950 transition-colors duration-300 group-hover:text-brand-500 sm:text-xl md:text-2xl">
          {client.name}
        </p>
      </div>
      {client.photo ? (
        <img
          src={`/assets/obras/${client.photo}`}
          alt=""
          width={800}
          height={600}
          loading="lazy"
          className="mt-4 aspect-[4/3] w-full max-w-xs object-cover md:pointer-events-none md:absolute md:top-1/2 md:right-0 md:z-10 md:mt-0 md:w-72 md:-translate-y-1/2 md:opacity-0 md:shadow-xl md:transition-opacity md:duration-300 md:group-hover:opacity-100"
        />
      ) : null}
    </li>
  );
}

export function ClientsPageContent() {
  const [filter, setFilter] = useState<Filter>('all');
  const locale = localeFromPathname(useLocation().pathname);

  const clients =
    filter === 'public'
      ? PUBLIC_CLIENTS
      : filter === 'private'
        ? PRIVATE_CLIENTS
        : [...PUBLIC_CLIENTS, ...PRIVATE_CLIENTS];

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: m.clients_filter_all() },
    { id: 'public', label: m.clients_public_heading() },
    { id: 'private', label: m.clients_private_heading() },
  ];

  return (
    <>
      <PageHero
        title={m.page_clients_title()}
        subtitle={m.page_clients_body()}
        image="/assets/obras/cp-madariaga/02.webp"
      >
        <div className="mt-14 flex flex-wrap gap-x-20 gap-y-10">
          <Counter value={PUBLIC_CLIENTS.length} label={m.clients_count_public()} delay="0.5s" />
          <Counter value={PRIVATE_CLIENTS.length} label={m.clients_count_private()} delay="0.7s" />
        </div>
      </PageHero>

      <section className="bg-white py-16 md:py-24">
        <Container className="max-w-7xl">
          <div
            role="group"
            aria-label={m.clients_filter_label()}
            className="flex flex-wrap items-center gap-3"
          >
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  'rounded-full border px-6 py-2.5 font-display text-[13px] font-bold tracking-wider uppercase transition-colors',
                  filter === id
                    ? 'border-brand-500 bg-brand-500 text-brand-950'
                    : 'border-brand-950/30 text-brand-950 hover:border-brand-500 hover:text-brand-500'
                )}
              >
                {label}
              </button>
            ))}
            <p role="status" className="sr-only">
              {m.clients_results({ count: clients.length })}
            </p>
          </div>

          <ul className="mt-10 border-t border-brand-950/20">
            {clients.map((client) => (
              <ClientRow key={client.name} client={client} />
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-brand-950 py-20 text-center text-white md:py-28">
        <Container className="max-w-3xl">
          <h2 className="text-4xl font-extralight sm:text-5xl">
            <strong className="font-extrabold">{m.clients_cta_title()}</strong>
          </h2>
          <Link to={localizePath('/contact', locale)} className={`${pillButton('accent')} mt-10`}>
            {m.clients_cta_button()}
          </Link>
        </Container>
      </section>
    </>
  );
}
