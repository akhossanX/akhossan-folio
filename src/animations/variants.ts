import type { Variants } from 'framer-motion';

/** Calm fade-up used for section reveals on scroll. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

/** Staggered container for lists of cards / rows. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

/** Mobile navigation drawer slide-in. */
export const drawerVariants: Variants = {
  hidden: { x: '-100%' },
  visible: { x: 0, transition: { type: 'tween', duration: 0.25, ease: 'easeOut' } },
  exit: { x: '-100%', transition: { type: 'tween', duration: 0.2, ease: 'easeIn' } },
};
