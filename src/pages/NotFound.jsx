import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { AnimatedHeadline } from '../components/MotionPrimitives';
import { EXPRESSIVE_EASE, SPRING_SNAPPY } from '../utils/motion';

export function NotFound() {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  return (
    <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '480px' }}>
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EXPRESSIVE_EASE }}
        >
          <motion.span
            initial={prefersReduced ? undefined : { scale: 0.8, rotate: -6 }}
            animate={prefersReduced ? undefined : { scale: 1, rotate: 0 }}
            transition={SPRING_SNAPPY}
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: '5rem',
              fontWeight: 700,
              color: 'var(--color-red)',
              lineHeight: 1,
              marginBottom: '1rem',
            }}
          >
            404
          </motion.span>
          <AnimatedHeadline text="Page not found" as="h1" className="section-title" style={{ marginBottom: '0.75rem' }} immediate />
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            The page you are looking for does not exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button
              type="button"
              className="btn btn--outline"
              onClick={() => navigate(-1)}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <ArrowLeft size={16} aria-hidden="true" /> Go Back
            </motion.button>
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Link to="/" className="btn btn--primary">Go Home</Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
