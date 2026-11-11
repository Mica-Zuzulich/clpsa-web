import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';

import { cn } from '~/lib/utils';

/**
 * Hace aparecer su contenido (fade + leve subida) al entrar en pantalla, una
 * sola vez. El estado vive en `data-reveal` y se pone solo cuando el JS está
 * listo y el bloque está debajo del primer pantallazo: el prerender, el
 * contenido sin JS, lo que ya está a la vista al cargar y "reducir movimiento"
 * se ven siempre, sin ocultarse nunca (ver el estilo en app.css).
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Segundos de espera, para escalonar tarjetas. */
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = 'hidden';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        el.dataset.reveal = 'shown';
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={delay ? ({ '--reveal-delay': `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
