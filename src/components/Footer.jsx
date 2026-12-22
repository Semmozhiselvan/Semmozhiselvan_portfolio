import { motion, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EXPRESSIVE_EASE, SPRING_SNAPPY, VIEWPORT_ONCE } from '../utils/motion';

export function Footer() {
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.footer
      className="footer"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.45, ease: EXPRESSIVE_EASE }}
    >
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__name">{PROFILE.fullName}</span>
            <span className="footer__tagline">
              {PROFILE.role} · Designed and developed with passion.
            </span>
          </div>

          <div className="hero__socials">
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="GitHub profile"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </motion.a>
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="LinkedIn profile"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </motion.a>
            <motion.a
              href={`mailto:${PROFILE.email}`}
              className="social-chip"
              aria-label="Send email"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </motion.a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Semmozhiselvan. All rights reserved.</span>
          <motion.button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={scrollToTop}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </motion.button>
        </div>
      </div>
    </motion.footer>
  );
}
