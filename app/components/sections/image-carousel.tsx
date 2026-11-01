import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { m } from '~/paraglide/messages';

const SLIDES = [
  { src: '/pexels-alexasfotos-8865050.jpg' },
  { src: '/pexels-yunusemresahinoglu-14780771.jpg' },
  { src: '/pexels-markus-winkler-1430818-30885764.jpg' },
];

const AUTOPLAY_INTERVAL = 5000;

/**
 * Full-bleed background carousel. Meant to sit behind content via a parent
 * with `position: relative` — this component fills it with `absolute inset-0`.
 */
export function ImageCarousel() {
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [index]);

  // `index` is only ever produced via `% SLIDES.length` (see `goTo` and the
  // autoplay interval above), so it is always in range.
  const currentSlide = SLIDES[index]!;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentSlide.src}
          src={currentSlide.src}
          alt={m.carousel_slide_alt({ index: index + 1 })}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={m.carousel_go_to_slide({ index: i + 1 })}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
