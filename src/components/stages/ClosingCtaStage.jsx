import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { AnimatedHeadline } from '../MotionPrimitives';
import { PROFILE } from '../../data/profile';
import { SPRING_SNAPPY, VIEWPORT_ONCE, fadeUpItem, staggerContainer } from '../../utils/motion';

/** Stage 6: Dramatic full-width closing call-to-action stage with radiant scroll glow. */
export function ClosingCtaStage() {
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.15, 0.95]);
  const glowY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section
      ref={stageRef}
      className="cta-stage section"
      aria-labelledby="home-cta-heading"
    >
      <motion.div
        className="cta-stage__glow"
        aria-hidden="true"
        style={prefersReduced ? undefined : { scale: glowScale, y: glowY }}
      />

      <motion.div
        className="container cta-stage__inner"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <motion.span className="section-eyebrow" style={{ justifyContent: 'center' }} variants={fadeUpItem}>
          Ready to Collaborate
        </motion.span>

        <AnimatedHeadline
          id="home-cta-heading"
          text="Let's Build Something Unforgettable Together."
          as="h2"
          className="cta-stage__title"
          gradientFromIndex={2}
        />

        <motion.p className="cta-stage__subtitle" variants={fadeUpItem}>
          Available for full-time software engineering roles, freelance web applications, SaaS platforms, and AI automation projects.
        </motion.p>

        <motion.div className="cta-stage__actions" variants={fadeUpItem}>
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -2.5, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <Link to="/contact" className="btn btn--primary">
              <span>Let&apos;s Talk!</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={prefersReduced ? undefined : { y: -2.5 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <Link to="/projects" className="btn btn--outline">
              <span>See All Projects</span>
            </Link>
          </motion.div>

          <motion.div
            whileHover={prefersReduced ? undefined : { y: -2.5 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--accent"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
