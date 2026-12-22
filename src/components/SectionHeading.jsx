import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedHeadline } from './MotionPrimitives';
import { EXPRESSIVE_EASE, VIEWPORT_ONCE } from '../utils/motion';

export function SectionHeading({ id, eyebrow, title, subtitle }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className="section-heading"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.45, ease: EXPRESSIVE_EASE }}
    >
      {eyebrow && (
        <motion.span
          className="section-eyebrow"
          initial={prefersReduced ? undefined : { opacity: 0, x: -12 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.35, ease: EXPRESSIVE_EASE }}
        >
          {eyebrow}
        </motion.span>
      )}
      <AnimatedHeadline id={id} text={title} as="h2" className="section-title" delay={0.05} stagger={0.045} />
      {subtitle && (
        <motion.p
          className="section-subtitle"
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.42, delay: 0.14, ease: EXPRESSIVE_EASE }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
