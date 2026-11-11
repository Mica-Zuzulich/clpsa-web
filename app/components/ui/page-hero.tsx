import type { CSSProperties, ReactNode } from 'react';

import { Container } from '~/components/layout/container';

/**
 * Portada común de las páginas internas: foto de obra (distinta en cada
 * página, ver fotos-uso.md), capa azul oscura, línea celeste y título grande,
 * con entrada suave y corte diagonal abajo. Arranca bajo el header fijo.
 */
export function PageHero({
  title,
  image,
  subtitle,
  children,
}: {
  title: string;
  /** Ruta pública de la foto (public/assets/obras/...). */
  image: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="cut-bottom relative overflow-hidden bg-brand-950 pt-36 pb-24 text-white md:pt-44 md:pb-32">
      <img
        src={image}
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
      <Container className="relative max-w-7xl">
        <div
          aria-hidden
          className="rise-in h-[3px] w-16 bg-brand-500"
          style={{ '--rise-delay': '0s' } as CSSProperties}
        />
        <h1
          className="rise-in mt-5 text-5xl font-extralight sm:text-6xl md:text-7xl"
          style={{ '--rise-delay': '0.1s' } as CSSProperties}
        >
          <strong className="font-extrabold">{title}</strong>
        </h1>
        {subtitle ? (
          <p
            className="rise-in mt-6 max-w-3xl text-lg leading-relaxed text-white/85"
            style={{ '--rise-delay': '0.3s' } as CSSProperties}
          >
            {subtitle}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
