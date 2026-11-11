import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { cn } from '~/lib/utils';

const DURATION_MS = 1500;

/**
 * Número que sube desde 0 al entrar en pantalla. `value` es el texto final
 * (ej. "+45") y se anima una sola vez, con easing suave (ease-out cúbico) y 1,5 s; si no contiene dígitos (un marcador como "[—]") se muestra tal
 * cual. Con "reducir movimiento" activo, o antes de hidratar, muestra el valor final.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const match = /^(\D*)(\d+)(\D*)$/.exec(value);
  const target = match ? Number(match[2]) : null;
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Avance de la animación; null = todavía no empezó (se muestra 0).
  const [progress, setProgress] = useState<number | null>(null);
  // Falso en el prerender y en el primer render del cliente: el número queda
  // invisible (opacity 0) hasta que el JS esté listo, así no se ve el valor
  // final, luego 0 y luego la subida.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null || reduceMotion) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / DURATION_MS, 1);
        setProgress(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, reduceMotion]);

  if (!match || target === null) return <span className={className}>{value}</span>;

  // Con "reducir movimiento": valor final, sin animar.
  const shown = reduceMotion ? target : (progress ?? 0);

  // El número que sube se oculta a los lectores de pantalla (leerían valores
  // intermedios); ellos reciben solo el valor final. Sin JavaScript, el
  // <noscript> muestra el valor final encima del espacio que reserva el número.
  return (
    <span ref={ref} className={cn('relative inline-block', className)}>
      <span aria-hidden className={cn('tabular-nums', !hydrated && 'opacity-0')}>
        {match[1]}
        {shown}
        {match[3]}
      </span>
      <noscript>
        <span className="absolute inset-0 tabular-nums">{value}</span>
      </noscript>
      <span className="sr-only">{value}</span>
    </span>
  );
}
