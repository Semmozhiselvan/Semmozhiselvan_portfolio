import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Compass, Download, GraduationCap, Target, User } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { EducationTimeline } from './EducationTimeline';
import { AnimatedHeadline, TiltCard } from './MotionPrimitives';
import {
  EXPRESSIVE_EASE,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from '../utils/motion';

const ABOUT_IMAGE_SRC = null;

export function AboutSection() {
  const gridRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });
  const asideY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section id="about" className="section section--alt" aria-labelledby="about-section-heading">
      <div className="container">
        <SectionHeading
          id="about-section-heading"
          eyebrow="About Me"
          title="About Me"
          subtitle="A little about my journey."
        />

        <div ref={gridRef} className="about-grid">
          <motion.div
            className="about-aside"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EXPRESSIVE_EASE }}
            style={prefersReduced ? undefined : { y: asideY }}
          >
            <TiltCard maxTilt={8} hoverScale={1.015} glareOpacity={0.14}>
              <div className="about-portrait">
                <div
                  className={`about-portrait__box ${
                    ABOUT_IMAGE_SRC ? 'about-portrait__box--photo' : ''
                  }`}
                >
                  {ABOUT_IMAGE_SRC ? (
                    <img
                      src={ABOUT_IMAGE_SRC}
                      alt={`${PROFILE.fullName}`}
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <motion.span
                        className="about-portrait__initials"
                        aria-hidden="true"
                        whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: -3 }}
                        transition={SPRING_SNAPPY}
                      >
                        SM
                      </motion.span>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                        {PROFILE.fullName}
                      </span>
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {PROFILE.role} · {PROFILE.shortLocation}
                      </span>
                    </>
                  )}
                </div>

                <motion.a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  style={{ width: '100%' }}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </motion.a>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            className="about-story"
            variants={staggerContainer(0.11, 0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <motion.div className="about-block" variants={fadeUpItem}>
              <h3 id="about-heading" className="about-block__heading">
                <User size={18} aria-hidden="true" />
                <span>Introduction</span>
              </h3>
              <p>{PROFILE.about.intro}</p>
            </motion.div>

            <motion.div className="about-block" variants={fadeUpItem}>
              <h3 className="about-block__heading">
                <Compass size={18} aria-hidden="true" />
                <span>Developer Journey</span>
              </h3>
              <p>{PROFILE.about.journey}</p>
            </motion.div>

            <motion.div
              className="goal-callout"
              variants={fadeUpItem}
              whileHover={prefersReduced ? undefined : { x: 4 }}
              transition={SPRING_SNAPPY}
            >
              <h3 className="about-block__heading">
                <Target size={18} aria-hidden="true" />
                <span>Career Goal</span>
              </h3>
              <p>{PROFILE.about.careerGoal}</p>
            </motion.div>
          </motion.div>
        </div>

        <div className="education-wrapper">
          <div className="sub-heading">
            <GraduationCap size={22} aria-hidden="true" />
            <AnimatedHeadline text="Education" as="h3" style={{ fontSize: 'inherit', fontWeight: 'inherit' }} />
          </div>
          <EducationTimeline />
        </div>
      </div>
    </section>
  );
}
