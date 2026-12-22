import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Lock } from 'lucide-react';
import { TiltCard } from './MotionPrimitives';
import { EXPRESSIVE_EASE, SPRING_SNAPPY } from '../utils/motion';

export function ProjectCard({ project, index }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      layout
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.36, delay: index * 0.05, ease: EXPRESSIVE_EASE }}
      style={{ height: '100%' }}
    >
      <TiltCard maxTilt={6} hoverScale={1.012} glareOpacity={0.14}>
        <article className="project-card" style={{ height: '100%' }}>
          <div className="project-mockup" aria-hidden="true">
            <div className="project-mockup__topbar">
              <div className="project-mockup__dots">
                <span />
                <span />
                <span />
              </div>
              <span className="project-mockup__num">PROJECT {project.id}</span>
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

          <div className="project-card__body">
            <div className="project-card__header">
              <span className="project-card__category">
                {project.categories.join(' · ')}
              </span>
              {project.github.isPrivate ? (
                <span className="project-card__privacy" title={project.github.note}>
                  <Lock size={12} aria-hidden="true" />
                  <span>{project.github.label}</span>
                </span>
              ) : (
                <span className="project-card__privacy" title={project.github.note}>
                  <Github size={12} aria-hidden="true" />
                  <span>GitHub Pending</span>
                </span>
              )}
            </div>

            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__desc">{project.description}</p>

            <ul className="project-card__features" aria-label="Key features">
              {project.features.slice(0, 6).map((feature) => (
                <li key={feature} className="project-card__feature">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="project-card__tech" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-card__footer">
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {project.github.isPrivate
                  ? 'Source code available for authorized review.'
                  : 'GitHub repository link placeholder.'}
              </span>

              <motion.div
                whileHover={prefersReduced ? undefined : { x: 2, y: -1 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={SPRING_SNAPPY}
              >
                <Link to={`/projects/${project.slug}`} className="btn btn--primary btn--sm">
                  <span>View Details</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
