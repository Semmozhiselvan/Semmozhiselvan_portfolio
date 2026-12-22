import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { AnimatedHeadline, TiltCard } from './MotionPrimitives';
import { EXPRESSIVE_EASE, SPRING_SNAPPY, fadeUpItem, popBadgeItem, staggerContainer } from '../utils/motion';

import myPhoto from '../assets/my photo.jpeg';

/**
 * To replace the profile photo: swap the file at src/assets/my photo.jpeg
 */
const PROFILE_IMAGE_SRC = myPhoto;

export function HeroSection() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const headlines = PROFILE.hero.dynamicHeadlines;
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const ambientY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 88]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [0, -2.5]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [headlines.length]);

  const hasPhoto = Boolean(PROFILE_IMAGE_SRC);

  return (
    <section ref={heroRef} id="home" className="hero" aria-label="Introduction">
      <motion.div
        className="hero__ambient"
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: ambientY }}
      >
        <span className="hero__orb hero__orb--navy" />
        <span className="hero__orb hero__orb--red" />
        <span className="hero__orb hero__orb--glow" />
      </motion.div>
      <div className="hero__fade" aria-hidden="true" />

      <div className="container hero__grid">
        <motion.div
          variants={staggerContainer(0.075, 0.04)}
          initial="hidden"
          animate="visible"
          style={prefersReduced ? undefined : { y: copyParallaxY, opacity: copyOpacity }}
        >
          <motion.p className="hero__eyebrow-line" variants={fadeUpItem}>
            FULL STACK &middot; SAAS PLATFORMS &middot; AI AUTOMATION
          </motion.p>

          <AnimatedHeadline
            as="h1"
            text="Building Modern Web Applications & Intelligent Experiences."
            className="hero__title"
            immediate
            delay={0.1}
            stagger={0.048}
            gradientFromIndex={3}
          />

          <motion.div className="hero__dynamic" aria-live="polite" variants={fadeUpItem}>
            <span className="hero__dynamic-prefix" aria-hidden="true">
              &gt;_
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={headlines[headlineIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EXPRESSIVE_EASE }}
              >
                {headlines[headlineIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p className="hero__intro" variants={fadeUpItem}>
            {PROFILE.hero.intro}
          </motion.p>

          {/* Dual rounded-pill CTAs inspired by the reference layout */}
          <motion.div className="hero__actions" variants={fadeUpItem}>
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={SPRING_SNAPPY}
            >
              <Link to="/projects" className="btn btn--outline">
                <span>View Projects</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={SPRING_SNAPPY}
            >
              <Link to="/contact" className="btn btn--primary">
                <span>Let&apos;s Talk!</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={SPRING_SNAPPY}
            >
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <Download size={15} aria-hidden="true" />
                <span>Resume</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div className="hero__trust-pill" variants={popBadgeItem}>
            <Sparkles size={14} aria-hidden="true" />
            <span>
              {PROJECTS.length}+ Projects Built &middot; {PROFILE.company} &middot; {PROFILE.shortLocation}
            </span>
          </motion.div>

          <motion.div className="hero__socials" aria-label="Social profiles" variants={fadeUpItem}>
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
            </motion.a>
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </motion.a>
            <motion.a
              href={`mailto:${PROFILE.email}`}
              className="social-chip"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <Mail size={15} aria-hidden="true" />
              <span>Email</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="showcase-card-shell"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.62, delay: 0.16, ease: EXPRESSIVE_EASE }}
          style={
            prefersReduced
              ? undefined
              : { y: portraitParallaxY, scale: portraitScale, rotate: portraitRotate }
          }
        >
          <TiltCard maxTilt={10} hoverScale={1.015} glareOpacity={0.18}>
            <aside
              className={`profile-frame ${hasPhoto ? 'profile-frame--photo' : ''}`}
              aria-label="Developer profile highlight"
            >
              <div className={`profile-frame__canvas ${hasPhoto ? 'profile-frame__canvas--photo' : ''}`}>
                <div className="showcase-card__top">
                  <span className="showcase-card__tag">{PROFILE.role}</span>
                  <Link
                    to="/about"
                    className="showcase-card__arrow"
                    aria-label="Learn more about Semmozhiselvan"
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                {hasPhoto ? (
                  <img
                    src={PROFILE_IMAGE_SRC}
                    alt={`${PROFILE.fullName} — ${PROFILE.role}`}
                    className="profile-frame__img"
                    fetchPriority="high"
                  />
                ) : (
                  <>
                    <div className="profile-frame__monogram" aria-hidden="true">
                      SM
                    </div>
                    <p className="profile-frame__label">Profile Photo Placeholder</p>
                    <p className="profile-frame__hint">
                      <Camera
                        size={14}
                        aria-hidden="true"
                        style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
                      />
                      Professional portrait will be added here.
                    </p>
                  </>
                )}

                <div className="showcase-card__overlay">
                  <h2 className="showcase-card__title">{PROFILE.shortName}</h2>
                  <p className="showcase-card__desc">
                    B.E. CSE (2025) &middot; Building scalable SaaS platforms, REST APIs, and AI-powered automation.
                  </p>
                </div>
              </div>
            </aside>
          </TiltCard>

          <p className="showcase-card__caption">
            Currently engineering real-world software at <strong>{PROFILE.company}</strong>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
