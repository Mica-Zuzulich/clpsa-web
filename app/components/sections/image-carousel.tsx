import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

// Fotos de obra sin personas reconocibles (public/assets/portada/). Cada una
// tiene un WebP por ancho disponible; `position` es el object-position del
// recorte panorámico, para que no se corte lo importante.
type Slide = {
  name: string;
  widths: number[];
  /** Ancho x alto de la imagen más grande (reserva el espacio y evita saltos). */
  size: [number, number];
  position: string;
  alt: () => string;
};

const SLIDES: Slide[] = [
  {
    name: 'durazno',
    widths: [1280],
    size: [1280, 960],
    position: '60% 60%',
    alt: () => m.hero_slide_1_alt(),
  },
  {
    name: 'monte-hermoso',
    widths: [1280],
    size: [1280, 960],
    position: '50% 65%',
    alt: () => m.hero_slide_2_alt(),
  },
  {
    name: 'cementerio',
    widths: [1280],
    size: [1280, 720],
    position: '50% 40%',
    alt: () => m.hero_slide_3_alt(),
  },
];

const slideSrc = (slide: Slide, width: number) => `/assets/portada/${slide.name}-${width}.webp`;
const slideSrcSet = (slide: Slide) =>
  slide.widths.map((width) => `${slideSrc(slide, width)} ${width}w`).join(', ');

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
          key={slide.name}
          src={slideSrc(slide, Math.max(...slide.widths))}
          srcSet={slideSrcSet(slide)}
          sizes="100vw"
          alt={slide.alt()}
          width={slide.size[0]}
          height={slide.size[1]}
          style={{ objectPosition: slide.position }}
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
            key={slide.name}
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
