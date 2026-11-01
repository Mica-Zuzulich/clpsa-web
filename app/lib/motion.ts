import type { Variants } from 'framer-motion';

/** Applied to a grid/list container so its children stagger in one after another. */
export const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/** Entrance (fade + slide + scale) plus a hover lift, keyed for a single card. */
export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
  hover: { y: -6, scale: 1.04, transition: { type: 'spring', stiffness: 300, damping: 20 } },
};

/** A blurred glow layer that fades in with its card, then intensifies on hover. */
export const glowVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 0.35, transition: { duration: 0.6 } },
  hover: { opacity: 0.8, scale: 1.15, transition: { duration: 0.3, ease: 'easeOut' } },
};

export const tapScale = { scale: 0.96 };
