import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1600;

/**
 * Número que sube desde 0 al entrar en pantalla. `value` es el texto final
 * (ej. "+45"); si no contiene dígitos (un marcador como "[—]") se muestra tal
 * cual. Con "reducir movimiento" activo, o antes de hidratar, muestra el valor final.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const match = /^(\D*)(\d+)(\D*)$/.exec(value);
  const target = match ? Number(match[2]) : null;
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null || reduceMotion) return;

    let frame = 0;
    setCurrent(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / DURATION_MS, 1);
        setCurrent(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setCurrent(target);
    };
  }, [target, reduceMotion]);

  if (!match || current === null) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={className}>
      {match[1]}
      {current}
      {match[3]}
    </span>
  );
}
