import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { clientLogo, PRIVATE_CLIENTS, PUBLIC_CLIENTS, type Client } from '~/lib/clients';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

function ClientCard({ client }: { client: Client }) {
  const locale = localeFromPathname(useLocation().pathname);
  const logo = clientLogo(client);

  const content = logo ? (
    <img src={logo} alt={client.name} loading="lazy" className="max-h-14 w-full object-contain" />
  ) : (
    <span className="font-display text-base font-extrabold text-brand-950">{client.name}</span>
  );

  const base =
    'flex h-full min-h-28 flex-col items-center justify-center gap-2 border border-brand-950/15 bg-white px-5 py-6 text-center';

  if (!client.obra) return <div className={base}>{content}</div>;

  return (
    <Link
      to={`${localizePath('/work', locale)}#${client.obra}`}
      className={cn(base, 'transition-colors hover:border-brand-500')}
    >
      {content}
      <span className="text-xs font-semibold tracking-wide text-brand-500 uppercase">
        {m.clients_view_work()}
      </span>
    </Link>
  );
}

function ClientGroup({ heading, clients }: { heading: string; clients: Client[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-bold tracking-[0.2em] text-brand-500 uppercase">
        {heading}
      </h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {clients.map((client) => (
          <li key={client.name}>
            <ClientCard client={client} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Los dos grupos de clientes del brochure (sector público y empresas). */
export function ClientGroups() {
  return (
    <div className="grid gap-14">
      <ClientGroup heading={m.clients_public_heading()} clients={PUBLIC_CLIENTS} />
      <ClientGroup heading={m.clients_private_heading()} clients={PRIVATE_CLIENTS} />
    </div>
  );
}

/** Sección del inicio: título y los dos grupos. */
export function Clients() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="scroll-mt-20 bg-ink-50 py-20 md:py-28"
    >
      <Container className="max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase">
            {m.clients_eyebrow()}
          </p>
          <h2
            id="clients-heading"
            className="mt-4 text-4xl leading-tight font-extralight text-brand-950 sm:text-5xl"
          >
            {m.clients_title_light()}{' '}
            <strong className="font-extrabold">{m.clients_title_strong()}</strong>
          </h2>
        </div>
        <div className="mt-14">
          <ClientGroups />
        </div>
      </Container>
    </section>
  );
}
