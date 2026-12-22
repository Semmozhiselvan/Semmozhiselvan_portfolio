import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AnimatedHeadline, TiltCard } from '../components/MotionPrimitives';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import {
  EXPRESSIVE_EASE,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from '../utils/motion';
import { ArrowRight, BriefcaseBusiness, Code2, Layers, Users } from 'lucide-react';

/** Quick-glance stats strip */
function HeroStats() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '1rem',
        marginTop: '2.5rem',
      }}
    >
      {[
        { icon: Code2, label: 'Projects Built', value: `${PROJECTS.length}+` },
        { icon: Layers, label: 'Tech Stack', value: '15+ Tools' },
        { icon: BriefcaseBusiness, label: 'Role', value: 'Full Stack Dev' },
        { icon: Users, label: 'Focus', value: 'SaaS & AI Apps' },
      ].map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          style={{
            padding: '1.1rem 1.25rem',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-elevated)',
          }}
        >
          <Icon size={18} style={{ color: 'var(--color-red)', marginBottom: '0.5rem' }} aria-hidden="true" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {label}
          </div>
          <div style={{ fontWeight: 700, fontSize: '1rem' }}>{value}</div>
        </div>
      ))}
    </div>
  );
}

/** Featured project teasers for the Home page */
function FeaturedProjectsPreview() {
  const featured = PROJECTS.slice(0, 3);
  const prefersReduced = useReducedMotion();

  return (
    <section className="section" aria-labelledby="home-featured-heading" style={{ borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <motion.span
              className="section-eyebrow"
              initial={prefersReduced ? undefined : { opacity: 0, x: -12 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.35, ease: EXPRESSIVE_EASE }}
            >
              Selected Work
            </motion.span>
            <AnimatedHeadline
              id="home-featured-heading"
              text="Featured Projects"
              as="h2"
              className="section-title"
              style={{ marginTop: '0.5rem' }}
            />
          </div>
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <Link to="/projects" className="btn btn--outline btn--sm">
              View All Projects
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer(0.09, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.25rem' }}
        >
          {featured.map((project) => (
            <motion.div key={project.slug} variants={fadeUpItem} style={{ display: 'flex', flexDirection: 'column' }}>
              <TiltCard maxTilt={7} hoverScale={1.015} glareOpacity={0.14}>
                <Link
                  to={`/projects/${project.slug}`}
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    height: '100%',
                    borderRadius: 'var(--radius-lg)',
                  }}
                >
                  <article
                    className="project-card"
                    style={{
                      flex: 1,
                      padding: '1.375rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 600, color: 'var(--color-red)', textTransform: 'uppercase' }}>
                      {project.primaryCategory}
                    </span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{project.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0, flex: 1 }}>
                      {project.tagline}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-navy)' }}>
                      View Details <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </article>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Call-to-action strip before footer */
function HomeCTA() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="section section--alt" aria-labelledby="home-cta-heading" style={{ borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
      <motion.div
        className="container"
        style={{ maxWidth: '640px' }}
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <motion.span className="section-eyebrow" style={{ justifyContent: 'center' }} variants={fadeUpItem}>
          Get in Touch
        </motion.span>
        <AnimatedHeadline
          id="home-cta-heading"
          text="Let's Build Something Together."
          as="h2"
          className="section-title"
          style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}
        />
        <motion.p className="section-subtitle" style={{ marginBottom: '1.75rem' }} variants={fadeUpItem}>
          Open to full-time roles, freelance projects, and interesting collaborations.
        </motion.p>
        <motion.div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }} variants={fadeUpItem}>
          <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={prefersReduced ? undefined : { scale: 0.96 }} transition={SPRING_SNAPPY}>
            <Link to="/contact" className="btn btn--accent">
              Contact Me <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
          <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={prefersReduced ? undefined : { scale: 0.96 }} transition={SPRING_SNAPPY}>
            <Link to="/projects" className="btn btn--outline">
              See All Projects
            </Link>
          </motion.div>
          <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={prefersReduced ? undefined : { scale: 0.96 }} transition={SPRING_SNAPPY}>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsPreview />
      <HomeCTA />
    </>
  );
}
