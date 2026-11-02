import { Container } from '~/components/layout/container';
import { m } from '~/paraglide/messages';

/**
 * Página interna básica: franja azul marino con el título (queda detrás del
 * header, que acá arranca sólido) y un cuerpo con texto de relleno.
 */
export function PageShell({ title, body }: { title: string; body: string }) {
  return (
    <>
      <section className="bg-brand-950 pt-36 pb-16 text-white md:pt-44">
        <Container className="max-w-7xl">
          <h1 className="text-4xl font-extralight sm:text-5xl md:text-6xl">
            <strong className="font-extrabold">{title}</strong>
          </h1>
        </Container>
      </section>
      <section className="bg-white py-16 md:py-24">
        <Container className="max-w-3xl">
          <p className="text-lg leading-relaxed text-charcoal">{body}</p>
          <p className="mt-6 text-sm text-ink-500">{m.page_placeholder_note()}</p>
        </Container>
      </section>
    </>
  );
}
