import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Lock } from 'lucide-react';

export function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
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
            <div key={metric.label} className="mockup-metric">
              <div className="mockup-metric__label">{metric.label}</div>
              <div className="mockup-metric__value">{metric.value}</div>
            </div>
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

          <Link to={`/projects/${project.slug}`} className="btn btn--primary btn--sm">
            <span>View Details</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
