import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Container } from '~/components/layout/container';
import { ImageCarousel } from '~/components/sections/image-carousel';
import { buttonVariants } from '~/components/ui/button';
import { tapScale } from '~/lib/motion';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

const ROTATION_INTERVAL_MS = 3500;

const HERO_PHRASES = [
  () => m.hero_title(),
  () => m.hero_phrase_reliable(),
  () => m.hero_phrase_fast(),
  () => m.hero_phrase_scales(),
  () => m.hero_phrase_owned(),
] as const;

function useRotatingIndex(length: number, paused: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [length, paused]);

  return index;
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const activePhraseIndex = useRotatingIndex(HERO_PHRASES.length, Boolean(shouldReduceMotion));

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      // dark blue from the new palette
      className="relative overflow-hidden bg-brand-950"
    >
      {/* background: fullscreen image carousel */}
      <ImageCarousel />

      {/* overlay: dark blue gradient (same tone as the logo background) so the
          white text stays legible over any photo */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-gradient-to-r from-brand-950/95 via-brand-950/70 to-brand-950/20"
      />
      <div aria-hidden className="dot-grid absolute inset-0 z-0 opacity-10" />

      <Container className="relative z-10 py-24 md:py-40">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-brand-300/40 bg-brand-950/40 px-3 py-1 text-xs font-semibold tracking-widest text-brand-300 uppercase backdrop-blur-sm">
            {m.hero_eyebrow()}
          </span>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl leading-[1.1] font-bold text-white sm:text-6xl md:text-[64px]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activePhraseIndex}
                className="block"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                {HERO_PHRASES[activePhraseIndex]?.()}
              </motion.span>
            </AnimatePresence>
          </h1>

          {/* subtitle: was already in the messages JSON but never rendered in
              this component. Added now, matching how it appeared in the mockup. */}
          <p className="mt-5 max-w-xl text-lg text-white/80 sm:text-xl">{m.hero_subtitle()}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileTap={shouldReduceMotion ? undefined : tapScale}
              className={cn(
                buttonVariants({ size: 'lg' }),
                'border-0 uppercase tracking-wider text-white shadow-lg transition-opacity hover:opacity-90'
              )}
              // orange gradient CTA — the client wants orange carrying real
              // weight as the secondary brand color, not just an accent
              style={{
                background:
                  'linear-gradient(135deg, var(--color-flame-700), var(--color-flame-300))',
              }}
            >
              {m.hero_cta_primary()}
            </motion.a>
            <motion.a
              href="#work"
              whileTap={shouldReduceMotion ? undefined : tapScale}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'border-white/40 text-white uppercase tracking-wider hover:bg-white/10'
              )}
            >
              <PlayCircle className="h-5 w-5" aria-hidden />
              {m.hero_cta_secondary()}
            </motion.a>
          </div>
        </div>
      </Container>
    </section>
  );
}
