import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { SPRING_SNAPPY } from '../utils/motion';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.92 }}
      transition={SPRING_SNAPPY}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'sun' : 'moon'}
          aria-hidden="true"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -65, scale: 0.6 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 65, scale: 0.6 }}
          transition={{ duration: 0.22 }}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
      <span className="visually-hidden">
        {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      </span>
    </motion.button>
  );
}
