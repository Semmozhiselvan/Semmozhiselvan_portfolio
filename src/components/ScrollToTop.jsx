import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ArrowUp } from 'lucide-react';
import { SPRING_SNAPPY } from '../utils/motion';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="scroll-top-btn"
          aria-label="Scroll to top"
          onClick={handleScrollTop}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.8 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.85 }}
          whileHover={prefersReduced ? undefined : { y: -3, scale: 1.08 }}
          whileTap={prefersReduced ? undefined : { scale: 0.92 }}
          transition={SPRING_SNAPPY}
        >
          <ArrowUp size={18} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
