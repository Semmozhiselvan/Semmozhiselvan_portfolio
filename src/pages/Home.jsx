import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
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
  return (
    <section className="section" aria-labelledby="home-featured-heading" style={{ borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="section-eyebrow">Selected Work</span>
            <h2 id="home-featured-heading" className="section-title" style={{ marginTop: '0.5rem' }}>Featured Projects</h2>
          </div>
          <Link to="/projects" className="btn btn--outline btn--sm">
            View All Projects
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.25rem' }}>
          {featured.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
            >
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                style={{
                  flex: 1,
                  padding: '1.375rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-elevated)',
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
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Call-to-action strip before footer */
function HomeCTA() {
  return (
    <section className="section section--alt" aria-labelledby="home-cta-heading" style={{ borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '640px' }}>
        <span className="section-eyebrow" style={{ justifyContent: 'center' }}>Get in Touch</span>
        <h2 id="home-cta-heading" className="section-title" style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}>
          Let's Build Something Together.
        </h2>
        <p className="section-subtitle" style={{ marginBottom: '1.75rem' }}>
          Open to full-time roles, freelance projects, and interesting collaborations.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
          <Link to="/contact" className="btn btn--accent">
            Contact Me <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/projects" className="btn btn--outline">
            See All Projects
          </Link>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            Download Resume
          </a>
        </div>
      </div>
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
