import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { EXPRESSIVE_EASE } from '../utils/motion';

/** Expressive directional fade + scale transition wrapper applied to every route. */
export function PageTransition({ children }) {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const variants = prefersReduced
    ? {
        initial: { opacity: 0 },
        enter: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.1 } },
      }
    : {
        initial: { opacity: 0, y: 16, scale: 0.992 },
        enter: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.36, ease: EXPRESSIVE_EASE },
        },
        exit: {
          opacity: 0,
          y: -10,
          scale: 0.995,
          transition: { duration: 0.18, ease: 'easeIn' },
        },
      };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={variants}
        initial="initial"
        animate="enter"
        exit="exit"
        style={{ willChange: 'opacity, transform' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
