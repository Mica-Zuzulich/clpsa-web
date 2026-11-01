import { useRef, type CSSProperties } from 'react';
import { Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';

import { Section } from '~/components/layout/section';
import { ScrollGallery } from '~/components/sections/scroll-gallery';
import { m } from '~/paraglide/messages';

const CHAMBIFY_SCREENSHOTS = [
  '/phone_mockup_1018378.webp',
  '/phone_mockup_1018380.webp',
  '/phone_mockup_1018382.webp',
  '/phone_mockup_1018384.webp',
];

// How much extra scroll distance (lg+ only) drives the logo/text-sticky +
// gallery-separates effect below. The sticky row's own content is much
// shorter than 100vh, so it actually stays pinned longer than
// (this value - 100vh) — that extra pinned-but-static scrolling is what
// reads as "empty" teal space. Raise this for a slower effect (more empty
// scroll after), lower it for a snappier one (less empty scroll after).
const SCROLL_TRACK_HEIGHT = '105vh';

export function Work() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  // Drives the gallery-separation effect: 0 at the top of `trackRef`, 1 once
  // it's fully scrolled past (only meaningful on lg — see the track below).
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

  const featured = {
    title: m.work_chambify_title(),
    description: m.work_chambify_description(),
    tags: [m.work_chambify_tag_mobile(), m.work_chambify_tag_api(), m.work_chambify_tag_cloud()],
  };

  return (
    // no eyebrow/title/description here: moved inside the teal panel so
    // everything is a single block, without Section's white padding on top.
    <Section id="work" className="py-0 sm:py-0">
      {/* fullscreen featured project: a single teal panel with a large white
          card "floating" inside it (not a split that reaches the edges) —
          so it feels like one continuous background, not two stacked blocks. */}
      {/* Plain div, not motion: this panel is the full-bleed teal background
          for the section, so animating it in (even just a `y` offset) briefly
          exposes the white body background at the seam above it on load
          (#315). It must render in its final position immediately. */}
      <div
        className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-16 sm:py-24 lg:py-20"
        style={{
          background: 'linear-gradient(135deg, var(--color-sage-800), var(--color-sage-700))',
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 20% 20%, color-mix(in srgb, var(--color-sage-400) 40%, transparent), transparent 70%), radial-gradient(ellipse 60% 60% at 80% 80%, color-mix(in srgb, var(--color-sage-500) 40%, transparent), transparent 70%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          {/* eyebrow + badge: centrados arriba de todo el bloque */}
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="font-label text-sm font-medium tracking-wider text-sage-300 uppercase">
              {m.work_eyebrow()}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-label text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {m.work_badge()}
            </span>
          </div>

          {/* Track: on lg+ this gives the row below extra scroll distance to
              drive the gallery-separation effect (SCROLL_TRACK_HEIGHT). Below
              lg it collapses to content height — logo/text/gallery just
              stack normally, no pinning, no dead scroll space. */}
          <div
            ref={trackRef}
            className="relative mt-10 lg:h-[var(--scroll-track-h)]"
            style={{ '--scroll-track-h': SCROLL_TRACK_HEIGHT } as CSSProperties}
          >
            {/* Sticky block: pinned below the fixed navbar on lg+ while
                `trackRef` scrolls underneath it. Logo and text don't animate —
                they just stay put because the block is pinned; only the
                gallery images move, driven by scrollYProgress.
                top-20 matches the navbar's own h-20 (site-header.tsx) so the
                block pins right below it instead of sliding underneath/behind
                it. h-[calc(100vh-5rem)] + justify-center centers the block in
                the viewport space that's actually left below the navbar.
                Layout: logo + text side by side on top, gallery full-width
                below (it opens out to both sides, so it needs the whole
                panel's width, not just a third of it). */}
            <div className="flex flex-col items-center gap-10 lg:sticky lg:top-20 lg:h-[calc(100vh_-_5rem)] lg:justify-center lg:gap-48">
              <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
                {/* logo: the source PNG has a lot of baked-in white margin
                    around the mark itself, so it always looked small no
                    matter how the box was sized — cropped the asset (see
                    public/chambify_logo.png) to fix that at the source. Fixed
                    box size (not w-full) so it reads as a compact card
                    instead of stretching to fill its column; h-full/w-full +
                    object-contain on the img maximizes the mark inside that
                    box without distorting it. */}
                <motion.div
                  className="mx-auto flex h-56 w-56 shrink-0 items-center justify-center rounded-[2rem] bg-white p-6 shadow-2xl shadow-black/20 sm:h-64 sm:w-64 sm:p-7 lg:mx-0 lg:h-80 lg:w-80 lg:p-8"
                  initial={shouldReduceMotion ? undefined : { x: -24 }}
                  whileInView={shouldReduceMotion ? undefined : { x: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                  <img
                    src="/chambify_logo.png"
                    alt={featured.title}
                    className="h-full w-full object-contain"
                  />
                </motion.div>

                {/* text */}
                <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
                  <motion.h2
                    className="font-hanken text-2xl leading-[1.05] font-bold text-white sm:text-3xl"
                    initial={shouldReduceMotion ? undefined : { y: 20 }}
                    whileInView={shouldReduceMotion ? undefined : { y: 0 }}
                    viewport={{ once: true, amount: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  >
                    {m.work_title()}
                  </motion.h2>

                  <p className="max-w-2xl text-lg text-white/80 sm:text-xl">{m.work_subtitle()}</p>
                  <p className="max-w-2xl text-lg text-white/80 sm:text-xl">
                    {featured.description}
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                    {featured.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-label text-xs font-medium tracking-wider text-white/90 uppercase backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* gallery: full width, opens out to both sides as you scroll */}
              <ScrollGallery images={CHAMBIFY_SCREENSHOTS} progress={scrollYProgress} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
