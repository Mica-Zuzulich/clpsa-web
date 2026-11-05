import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

// Panorámicas de obra, sin personas reconocibles (public/assets/obras/).
const SLIDES = [
  { src: '/assets/obras/caps-tigre/01.webp' },
  { src: '/assets/obras/hosp-iriarte/03.webp' },
  { src: '/assets/obras/resonador-hops-belgrano/03.webp' },
  { src: '/assets/obras/arba-moron/03.webp' },
];

const AUTOPLAY_INTERVAL = 6000;

/**
 * Carrusel de fondo a pantalla completa. Va detrás del contenido: el padre
 * debe ser `position: relative`. Solo la primera foto carga de inmediato; las
 * demás se piden cuando el navegador lo considera oportuno (lazy).
 */
export function ImageCarousel() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const goTo = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [index, reduceMotion]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={m.carousel_slide_alt({ index: i + 1 })}
          width={1920}
          height={1080}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          aria-hidden={i !== index}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none',
            i === index ? 'opacity-100' : 'opacity-0'
          )}
        />
      ))}

      <div className="absolute inset-x-0 bottom-20 z-10 flex justify-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={m.carousel_go_to_slide({ index: i + 1 })}
            aria-current={i === index}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
            )}
          />
        ))}
      </div>
    </div>
  );
}
