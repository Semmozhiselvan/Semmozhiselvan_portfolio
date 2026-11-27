import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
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

export default function ProjectDetails() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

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
      <header className="project-detail-hero">
        <div className="container">
          <Link to="/projects" className="btn btn--ghost btn--sm" style={{ marginBottom: '1.25rem', paddingLeft: 0 }}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="section-eyebrow" style={{ marginBottom: '0.6rem' }}>
              Project {project.id} · {project.categories.join(' · ')}
            </span>
            <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>
              {project.title}
            </h1>
            <p className="section-subtitle" style={{ maxWidth: '72ch' }}>
              {project.tagline}
            </p>
          </motion.div>

          <div className="project-detail-meta">
            <div>
              <div className="profile-stat__label">Role</div>
              <div className="profile-stat__value">{project.role}</div>
            </div>
            <div>
              <div className="profile-stat__label">Year</div>
              <div className="profile-stat__value">{project.year}</div>
            </div>
            <div>
              <div className="profile-stat__label">Primary Domain</div>
              <div className="profile-stat__value">{project.primaryCategory}</div>
            </div>
            <div>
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
            </div>
          </div>

          {/* Hero Abstract UI Preview */}
          <div
            className="project-mockup"
            style={{
              marginTop: '1.75rem',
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
        </div>
      </header>

      <div className="container project-detail-grid">
        <div>
          <section className="detail-section">
            <h2>Project Overview</h2>
            <p>{project.details.overview}</p>
            <p>{project.description}</p>
          </section>

          <section className="detail-section">
            <h2>Problem Statement</h2>
            <p>{project.details.problem}</p>
          </section>

          <section className="detail-section">
            <h2>Solution</h2>
            <p>{project.details.solution}</p>
          </section>

          <section className="detail-section">
            <h2>My Contribution</h2>
            <ul className="detail-list">
              {project.details.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2>Engineering Challenges</h2>
            <ul className="detail-list">
              {project.details.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section" style={{ marginBottom: 0 }}>
            <h2>Screenshots &amp; UI Mockup Gallery</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {project.github.isPrivate
                ? 'Abstract UI module placeholders shown below in place of restricted production screenshots.'
                : 'Abstract UI module placeholders — ready to swap with application screenshots.'}
            </p>
            <div className="screenshots-grid">
              {project.mockup.modules.map((moduleName, idx) => (
                <div key={moduleName} className="screenshot-placeholder">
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
              ))}
            </div>
          </section>
        </div>

        <aside aria-label="Technical specifications">
          <div className="detail-section">
            <h2>Technologies</h2>
            <div className="skill-badges">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-section">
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
          </div>

          <div className="detail-section">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Layers size={18} style={{ color: 'var(--color-red)' }} aria-hidden="true" />
              <span>Architecture Overview</span>
            </h2>
            <div className="arch-stack">
              {project.details.architecture.map((arch) => (
                <div key={arch.layer} className="arch-layer">
                  <div className="arch-layer__name">{arch.layer}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{arch.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="goal-callout">
            <h3 style={{ fontSize: '0.98rem', marginBottom: '0.35rem' }}>
              {project.github.isPrivate ? 'Production Repository Policy' : 'Repository Status'}
            </h3>
            <p style={{ fontSize: '0.88rem' }}>{project.github.note}</p>
          </div>
        </aside>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        <nav className="project-nav-footer" aria-label="Project navigation">
          {prevProject ? (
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
          ) : (
            <div />
          )}

          {nextProject && (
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
          )}
        </nav>
      </div>
    </article>
  );
}
