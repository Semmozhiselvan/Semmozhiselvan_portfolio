import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Lock, Github } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { AnimatedHeadline, TiltCard } from '../MotionPrimitives';
import { EXPRESSIVE_EASE, SPRING_SNAPPY, VIEWPORT_ONCE } from '../../utils/motion';

function ShowcaseRow({ project, index }) {
  const rowRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isEven = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [34, -26]);
  const copyY = useTransform(scrollYProgress, [0, 1], [18, -14]);

  return (
    <motion.div
      ref={rowRef}
      className={`work-showcase-row ${isEven ? '' : 'work-showcase-row--reverse'}`}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.58, ease: EXPRESSIVE_EASE }}
    >
      <motion.div
        className="work-showcase-row__visual"
        style={prefersReduced ? undefined : { y: cardY }}
      >
        <TiltCard maxTilt={7} hoverScale={1.015} glareOpacity={0.16}>
          <Link
            to={`/projects/${project.slug}`}
            className="work-visual-card"
            aria-label={`View ${project.title} case study`}
          >
            <div className="work-visual-card__glow" aria-hidden="true" />
            <div className="work-visual-card__top">
              <span className="work-visual-card__id">PROJECT {project.id}</span>
              <span className="work-visual-card__pill">{project.year}</span>
            </div>

            <div className="work-visual-card__metrics">
              {project.mockup.metrics.map((m) => (
                <div key={m.label} className="work-metric-box">
                  <span className="work-metric-box__label">{m.label}</span>
                  <span className="work-metric-box__value">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="work-visual-card__modules">
              {project.mockup.modules.map((mod) => (
                <span key={mod} className="work-module-pill">
                  {mod}
                </span>
              ))}
            </div>
          </Link>
        </TiltCard>
      </motion.div>

      <motion.div
        className="work-showcase-row__copy"
        style={prefersReduced ? undefined : { y: copyY }}
      >
        <div className="work-showcase-row__meta">
          <span className="work-showcase-row__cat">{project.categories.join(' · ')}</span>
          <span className="project-card__privacy">
            {project.github.isPrivate ? (
              <>
                <Lock size={12} aria-hidden="true" />
                <span>Private</span>
              </>
            ) : (
              <>
                <Github size={12} aria-hidden="true" />
                <span>Pending Link</span>
              </>
            )}
          </span>
        </div>

        <h3 className="work-showcase-row__title">{project.title}</h3>
        <p className="work-showcase-row__desc">{project.tagline}</p>

        <div className="work-showcase-row__tags">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <motion.div
          style={{ display: 'inline-flex' }}
          whileHover={prefersReduced ? undefined : { x: 4 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={SPRING_SNAPPY}
        >
          <Link to={`/projects/${project.slug}`} className="btn btn--outline btn--sm">
            <span>View Case Study</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Stage 4: Selected Work showcase with alternating scroll parallax rows. */
export function WorkShowcaseStage() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="work-stage section" aria-labelledby="work-stage-heading">
      <div className="container">
        <div className="stage-heading-row">
          <div>
            <span className="section-eyebrow">Selected Work</span>
            <AnimatedHeadline
              id="work-stage-heading"
              text="Projects Built for Real Workflows."
              as="h2"
              className="section-title"
              style={{ marginTop: '0.5rem' }}
              gradientFromIndex={3}
            />
          </div>
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <Link to="/projects" className="btn btn--outline btn--sm">
              Filter All Projects <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="work-showcase-list">
          {PROJECTS.map((project, index) => (
            <ShowcaseRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
