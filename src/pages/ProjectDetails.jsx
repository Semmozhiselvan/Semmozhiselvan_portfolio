import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLenis } from 'lenis/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Github,
  Layers,
  Lock,
  Monitor,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { AnimatedHeadline, TiltCard } from '../components/MotionPrimitives';
import {
  EXPRESSIVE_EASE,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  popBadgeItem,
  staggerContainer,
} from '../utils/motion';

export default function ProjectDetails() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mockupParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [slug, lenis]);

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Project Not Found
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            The requested project page does not exist.
          </p>
          <Link to="/projects" className="btn btn--primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <article>
      <header ref={heroRef} className="project-detail-hero">
        <div className="container">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, x: -10 }}
            animate={prefersReduced ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: EXPRESSIVE_EASE }}
          >
            <Link to="/projects" className="btn btn--ghost btn--sm" style={{ marginBottom: '1.25rem', paddingLeft: 0 }}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EXPRESSIVE_EASE }}
          >
            <span className="section-eyebrow" style={{ marginBottom: '0.6rem' }}>
              Project {project.id} · {project.categories.join(' · ')}
            </span>
            <AnimatedHeadline
              as="h1"
              text={project.title}
              className="section-title"
              style={{ marginBottom: '0.75rem' }}
              immediate
              delay={0.08}
            />
            <p className="section-subtitle" style={{ maxWidth: '72ch' }}>
              {project.tagline}
            </p>
          </motion.div>

          <motion.div
            className="project-detail-meta"
            variants={staggerContainer(0.06, 0.14)}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUpItem}>
              <div className="profile-stat__label">Role</div>
              <div className="profile-stat__value">{project.role}</div>
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <div className="profile-stat__label">Year</div>
              <div className="profile-stat__value">{project.year}</div>
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <div className="profile-stat__label">Primary Domain</div>
              <div className="profile-stat__value">{project.primaryCategory}</div>
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <div className="profile-stat__label">Source Code</div>
              <div className="profile-stat__value" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                {project.github.isPrivate ? (
                  <>
                    <Lock size={14} aria-hidden="true" />
                    <span>{project.github.label}</span>
                  </>
                ) : (
                  <>
                    <Github size={14} aria-hidden="true" />
                    <span>{project.github.label}</span>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Abstract UI Preview with 3D Tilt & Parallax */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EXPRESSIVE_EASE }}
            style={prefersReduced ? { marginTop: '1.75rem' } : { marginTop: '1.75rem', y: mockupParallaxY }}
          >
            <TiltCard maxTilt={5} hoverScale={1.008} glareOpacity={0.12}>
              <div
                className="project-mockup"
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                }}
              >
                <div className="project-mockup__topbar">
                  <div className="project-mockup__dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="project-mockup__num">SYSTEM OVERVIEW MOCKUP · {project.id}</span>
                </div>

                <div className="project-mockup__panel">
                  {project.mockup.metrics.map((metric) => (
                    <motion.div
                      key={metric.label}
                      className="mockup-metric"
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      transition={SPRING_SNAPPY}
                    >
                      <div className="mockup-metric__label">{metric.label}</div>
                      <div className="mockup-metric__value">{metric.value}</div>
                    </motion.div>
                  ))}
                </div>

                <div className="project-mockup__modules">
                  {project.mockup.modules.map((mod) => (
                    <span key={mod} className="mockup-module">
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </header>

      <div className="container project-detail-grid">
        <motion.div
          variants={staggerContainer(0.08, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.section className="detail-section" variants={fadeUpItem}>
            <h2>Project Overview</h2>
            <p>{project.details.overview}</p>
            <p>{project.description}</p>
          </motion.section>

          <motion.section className="detail-section" variants={fadeUpItem}>
            <h2>Problem Statement</h2>
            <p>{project.details.problem}</p>
          </motion.section>

          <motion.section className="detail-section" variants={fadeUpItem}>
            <h2>Solution</h2>
            <p>{project.details.solution}</p>
          </motion.section>

          <motion.section className="detail-section" variants={fadeUpItem}>
            <h2>My Contribution</h2>
            <ul className="detail-list">
              {project.details.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.section>

          <motion.section className="detail-section" variants={fadeUpItem}>
            <h2>Engineering Challenges</h2>
            <ul className="detail-list">
              {project.details.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </motion.section>

          <motion.section className="detail-section" style={{ marginBottom: 0 }} variants={fadeUpItem}>
            <h2>Screenshots &amp; UI Mockup Gallery</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {project.github.isPrivate
                ? 'Abstract UI module placeholders shown below in place of restricted production screenshots.'
                : 'Abstract UI module placeholders — ready to swap with application screenshots.'}
            </p>
            <div className="screenshots-grid">
              {project.mockup.modules.map((moduleName, idx) => (
                <TiltCard key={moduleName} maxTilt={7} hoverScale={1.018} glareOpacity={0.12}>
                  <div className="screenshot-placeholder" style={{ height: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          color: 'var(--color-red)',
                          fontWeight: 600,
                        }}
                      >
                        VIEW 0{idx + 1}
                      </span>
                      <Monitor size={16} style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{moduleName}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        Placeholder frame for {moduleName.toLowerCase()} interface.
                      </div>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </motion.section>
        </motion.div>

        <motion.aside
          aria-label="Technical specifications"
          variants={staggerContainer(0.08, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div className="detail-section" variants={fadeUpItem}>
            <h2>Technologies</h2>
            <motion.div
              className="skill-badges"
              variants={staggerContainer(0.03, 0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              {project.technologies.map((tech) => (
                <motion.span
                  key={tech}
                  className="tech-tag"
                  variants={popBadgeItem}
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
                  transition={SPRING_SNAPPY}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="detail-section" variants={fadeUpItem}>
            <h2>Main Features</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {project.features.map((feature) => (
                <li
                  key={feature}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}
                >
                  <CheckCircle2 size={15} style={{ color: 'var(--color-red)', flexShrink: 0 }} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="detail-section" variants={fadeUpItem}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Layers size={18} style={{ color: 'var(--color-red)' }} aria-hidden="true" />
              <span>Architecture Overview</span>
            </h2>
            <div className="arch-stack">
              {project.details.architecture.map((arch, idx) => (
                <motion.div
                  key={arch.layer}
                  className="arch-layer"
                  initial={prefersReduced ? undefined : { opacity: 0, x: 14 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                  whileHover={prefersReduced ? undefined : { x: 4 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.36, delay: idx * 0.08, ease: EXPRESSIVE_EASE }}
                >
                  <div className="arch-layer__name">{arch.layer}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{arch.detail}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="goal-callout" variants={fadeUpItem}>
            <h3 style={{ fontSize: '0.98rem', marginBottom: '0.35rem' }}>
              {project.github.isPrivate ? 'Production Repository Policy' : 'Repository Status'}
            </h3>
            <p style={{ fontSize: '0.88rem' }}>{project.github.note}</p>
          </motion.div>
        </motion.aside>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        <nav className="project-nav-footer" aria-label="Project navigation">
          {prevProject ? (
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3, x: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={SPRING_SNAPPY}
            >
              <Link to={`/projects/${prevProject.slug}`} className="project-nav-card">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span style={{ fontWeight: 700 }}>{prevProject.title}</span>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}

          {nextProject && (
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3, x: 2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={SPRING_SNAPPY}
            >
              <Link to={`/projects/${nextProject.slug}`} className="project-nav-card project-nav-card--next">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <span>Next Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span style={{ fontWeight: 700 }}>{nextProject.title}</span>
              </Link>
            </motion.div>
          )}
        </nav>
      </div>
    </article>
  );
}
