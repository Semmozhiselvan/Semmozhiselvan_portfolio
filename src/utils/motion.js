/** Shared Bold & Expressive motion curves, springs, and variants. */

export const EXPRESSIVE_EASE = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.7,
};

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export const SPRING_TILT = {
  stiffness: 260,
  damping: 22,
  mass: 0.6,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
};

export const staggerContainer = (staggerChildren = 0.06, delayChildren = 0.04) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const fadeUpItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EXPRESSIVE_EASE },
  },
};

export const popBadgeItem = {
  hidden: { opacity: 0, scale: 0.86, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SPRING_SNAPPY,
  },
};

export const slideFromLeftItem = {
  hidden: { opacity: 0, x: -18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: EXPRESSIVE_EASE },
  },
};
