import { useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { CountUp } from '~/components/ui/count-up';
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
      <p className="mt-1 font-display text-7xl leading-none font-extrabold text-brand-500 sm:text-8xl md:text-9xl">
        <CountUp value={String(value)} />
      </p>
    </div>
  );
}

/** Fila editorial: nombre grande y línea separadora; la foto relacionada aparece con hover (escritorio) o debajo (celular). */
function ClientRow({ client }: { client: Client }) {
  return (
    <li className="group relative border-b border-brand-950/20 py-6 md:py-8">
      <p className="font-display text-3xl leading-tight font-extralight text-brand-950 transition-colors duration-300 group-hover:text-brand-500 sm:text-4xl md:text-5xl">
        {client.name}
      </p>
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

/** Franja de logos con desplazamiento lento. No se muestra si no hay ningún logo cargado. */
function LogoStrip() {
  const logos = [...PUBLIC_CLIENTS, ...PRIVATE_CLIENTS].flatMap((client) => {
    const src = clientLogo(client);
    return src ? [{ name: client.name, src }] : [];
  });
  if (logos.length === 0) return null;

  // Se repite el conjunto hasta llenar el ancho; la pista se duplica para el bucle sin saltos.
  const half = Array.from({ length: Math.ceil(10 / logos.length) }, () => logos).flat();

  return (
    <section aria-label={m.clients_logos_label()} className="overflow-hidden bg-ink-50 py-12">
      <ul className="clients-marquee flex w-max items-center gap-16 px-8">
        {[...half, ...half].map((logo, index) => (
          <li key={`${logo.name}-${index}`} aria-hidden={index >= half.length || undefined}>
            <img
              src={logo.src}
              alt={index >= half.length ? '' : logo.name}
              loading="lazy"
              className="h-12 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </section>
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
      <section className="relative overflow-hidden bg-brand-950 pt-36 pb-24 text-white [clip-path:polygon(0_0,100%_0,100%_calc(100%-2.5rem),0_100%)] md:pt-44 md:pb-32 md:[clip-path:polygon(0_0,100%_0,100%_calc(100%-5rem),0_100%)]">
        {/* Foto de obra (panorámica con cielo y estructura) con capa azul oscuro para el texto. */}
        <img
          src="/assets/obras/caps-la-rotonda/03.webp"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/85 to-brand-950/70"
        />
        {/* Trama sutil de líneas, tipo plano. */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        <Container className="relative max-w-7xl">
          <div
            aria-hidden
            className="rise-in h-[3px] w-16 bg-brand-500"
            style={{ '--rise-delay': '0s' } as CSSProperties}
          />
          <h1
            className="rise-in mt-5 text-4xl font-extralight sm:text-5xl md:text-6xl"
            style={{ '--rise-delay': '0.1s' } as CSSProperties}
          >
            <strong className="font-extrabold">{m.page_clients_title()}</strong>
          </h1>
          <p
            className="rise-in mt-6 max-w-3xl text-lg leading-relaxed text-white/85"
            style={{ '--rise-delay': '0.3s' } as CSSProperties}
          >
            {m.page_clients_body()}
          </p>
          <div className="mt-14 flex flex-wrap gap-x-20 gap-y-10">
            <Counter value={PUBLIC_CLIENTS.length} label={m.clients_count_public()} delay="0.5s" />
            <Counter
              value={PRIVATE_CLIENTS.length}
              label={m.clients_count_private()}
              delay="0.7s"
            />
          </div>
        </Container>
      </section>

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

      <LogoStrip />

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
