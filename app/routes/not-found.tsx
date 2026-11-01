import { Container } from '~/components/layout/container';
import { buttonVariants } from '~/components/ui/button';
import { m } from '~/paraglide/messages';
import { localizeHref } from '~/paraglide/runtime';

export function meta() {
  return [{ title: m.not_found_title() }, { name: 'robots', content: 'noindex' }];
}

export default function NotFound() {
  return (
    <Container className="flex min-h-dvh flex-col items-center justify-center gap-5 py-24 text-center">
      <p className="font-display text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-bold">{m.not_found_title()}</h1>
      <p className="max-w-md text-muted-foreground">{m.not_found_description()}</p>
      <a href={localizeHref('/')} className={buttonVariants()}>
        {m.not_found_cta()}
      </a>
    </Container>
  );
}
