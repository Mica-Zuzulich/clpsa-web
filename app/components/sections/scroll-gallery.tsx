import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

import { Image } from '~/components/media/image';
import { m } from '~/paraglide/messages';

// Intrinsic size of the phone-mockup screenshots (see public/phone_mockup_*.webp).
const MOCKUP_WIDTH = 294;
const MOCKUP_HEIGHT = 512;

// Matches the `lg` breakpoint that `work.tsx` already gates the sticky-pin
// scroll track on — below it there's no pinning, so the horizontal fan-out
// (which relies on that extra pinned scroll distance, and on large x offsets
// that clip on narrow viewports) doesn't make sense either. Below `lg` the
// cards cascade open vertically instead, using only small/safe x offsets.
//
// Read directly with `matchMedia` inside the transform functions below
// instead of caching it in React state: this page is prerendered
// (`react-router.config.ts` — `ssr: false` + `prerender`), so there's no
// `window` at render time on the server, and a `useState`/`useEffect` pair
// meant to correct that after mount left the desktop layout permanently
// stuck on the mobile poses in testing. Reading it fresh inside the
// transform avoids the whole class of hydration-timing bugs — it only ever
// runs client-side, on each scroll update.
const DESKTOP_QUERY = '(min-width: 1024px)';

function isDesktopViewport() {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches;
}

type Pose = { x: number; y: number; rotate: number; scale: number };

// Progress (0-1) at which the cards finish opening. Below this they animate
// from `initial` to `final`; above it they just HOLD at `final` while the
// row is still pinned — without this hold, "final" only appeared for an
// instant right as the sticky row released, so it scrolled away before it
// could actually be read. Lower this to open sooner / hold longer.
const OPEN_AT = 0.85;

// One entry per image, in render order. `zIndex` is fixed (front cards stay
// in front the whole time); `initial` is the barely-overlapping stacked pose
// (2 front, 2 back) shown at the top of the scroll track — small enough to
// be safe at any viewport width, so it's shared by both layouts below.
//
// `final` (lg+ only) is the desktop opened-out pose: a wide left/right fan
// across the full panel width, driven by the sticky-pinned scroll track in
// `work.tsx`. Large x offsets here are fine because they only apply once
// there's room for them.
//
// `finalMobile` (<lg) opens the same stack DOWNWARD instead of sideways —
// large horizontal offsets are what caused the clipping/overlap on narrow
// screens, so below `lg` x barely moves and y does the separating instead.
// Unlike `final`, these are top-anchored (0, 220, 440, 660: see the `lg:`
// anchor switch in `GalleryImage`) rather than centered — the cascade needs
// the container's full height below the stack's start, not half of it
// wasted above as a gap before the cards appear.
//
// No `rotate` anywhere on purpose — cards stay straight/vertical the whole
// time, only their position changes.
const GALLERY_LAYOUT: { zIndex: number; initial: Pose; final: Pose; finalMobile: Pose }[] = [
  // back-left
  {
    zIndex: 10,
    initial: { x: -44, y: -28, rotate: 0, scale: 0.92 },
    final: { x: -430, y: 10, rotate: 0, scale: 1 },
    finalMobile: { x: -16, y: 0, rotate: 0, scale: 1 },
  },
  // back-right
  {
    zIndex: 20,
    initial: { x: 44, y: -28, rotate: 0, scale: 0.92 },
    final: { x: 430, y: 10, rotate: 0, scale: 1 },
    finalMobile: { x: 16, y: 130, rotate: 0, scale: 1 },
  },
  // front-left
  {
    zIndex: 30,
    initial: { x: -24, y: 18, rotate: 0, scale: 1 },
    final: { x: -160, y: 70, rotate: 0, scale: 1 },
    finalMobile: { x: -16, y: 260, rotate: 0, scale: 1 },
  },
  // front-right
  {
    zIndex: 40,
    initial: { x: 24, y: 18, rotate: 0, scale: 1 },
    final: { x: 160, y: 70, rotate: 0, scale: 1 },
    finalMobile: { x: 16, y: 390, rotate: 0, scale: 1 },
  },
];

// Interpolates 0 -> OPEN_AT -> 1 the same way the old `useTransform(progress,
// [0, OPEN_AT, 1], [from, to, to])` range form did, but recomputes `to`
// (desktop vs. mobile) fresh on every call instead of baking it into a
// range captured at render time.
function openProgress(p: number, from: number, to: number) {
  if (p >= OPEN_AT) return to;
  return from + (to - from) * (p / OPEN_AT);
}

function GalleryImage({
  src,
  alt,
  progress,
  layout,
  reduced,
}: {
  src: string;
  alt: string;
  progress: MotionValue<number>;
  layout: (typeof GALLERY_LAYOUT)[number];
  reduced: boolean;
}) {
  // Reduced motion: pin every breakpoint to `final` so the card renders at
  // rest instead of tracking scroll.
  const x = useTransform(progress, (p) => {
    const final = isDesktopViewport() ? layout.final : layout.finalMobile;
    return reduced ? final.x : openProgress(p, layout.initial.x, final.x);
  });
  const y = useTransform(progress, (p) => {
    const final = isDesktopViewport() ? layout.final : layout.finalMobile;
    return reduced ? final.y : openProgress(p, layout.initial.y, final.y);
  });
  const rotate = useTransform(progress, (p) => {
    const final = isDesktopViewport() ? layout.final : layout.finalMobile;
    return reduced ? final.rotate : openProgress(p, layout.initial.rotate, final.rotate);
  });
  const scale = useTransform(progress, (p) => {
    const final = isDesktopViewport() ? layout.final : layout.finalMobile;
    return reduced ? final.scale : openProgress(p, layout.initial.scale, final.scale);
  });

  return (
    // Outer div does the static anchor offset via plain Tailwind transform
    // classes (a CSS breakpoint, not JS state, so it's correct immediately
    // on paint with no hydration/effect timing to get wrong); the inner
    // motion.div layers the animated x/y/rotate/scale on top. Keeping these
    // on separate elements avoids the animated inline transform (set by
    // framer-motion) clobbering the static one. Desktop anchors at the
    // container's vertical center (cards fan out sideways around it);
    // mobile anchors at the top (cards cascade down through the container's
    // height — see `finalMobile` above).
    <div className="absolute top-0 left-1/2 -translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2">
      <motion.div style={{ x, y, rotate, scale, zIndex: layout.zIndex }}>
        <Image
          src={src}
          width={MOCKUP_WIDTH}
          height={MOCKUP_HEIGHT}
          alt={alt}
          className="w-64 rounded-2xl object-contain drop-shadow-xl sm:w-72 lg:w-96"
        />
      </motion.div>
    </div>
  );
}

/**
 * Scroll-driven gallery: images start stacked/overlapping and separate as
 * `progress` (a scrollYProgress MotionValue owned by the parent's scroll
 * track) goes from 0 to 1 — sideways on desktop, downward below `lg`. See
 * `GALLERY_LAYOUT` above to tune the poses.
 */
export function ScrollGallery({
  images,
  progress,
}: {
  images: string[];
  progress: MotionValue<number>;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    // Tall below `lg` to fit the vertical cascade (4 stacked cards) without
    // clipping top/bottom; short on desktop, where cards fan out sideways
    // within the panel's own width instead.
    <div className="relative h-[750px] w-full lg:h-[480px]">
      {images.slice(0, GALLERY_LAYOUT.length).map((src, i) => (
        <GalleryImage
          key={src}
          src={src}
          alt={m.work_carousel_slide_alt({ index: i + 1 })}
          progress={progress}
          layout={GALLERY_LAYOUT[i]!}
          reduced={!!shouldReduceMotion}
        />
      ))}
    </div>
  );
}
