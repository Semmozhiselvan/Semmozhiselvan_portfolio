import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, Code2, Eye, Layers } from 'lucide-react';

function LearningIllustration({ type }) {
  if (type === 'mern') {
    return (
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: 'var(--color-red)',
            }}
          >
            FULL STACK ARCHITECTURE
          </span>
          <Layers size={18} style={{ color: 'var(--color-navy)' }} aria-hidden="true" />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.4rem',
          }}
        >
          {['MongoDB', 'Express', 'React', 'Node.js'].map((item) => (
            <div
              key={item}
              style={{
                padding: '0.5rem 0.25rem',
                borderRadius: '4px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-elevated)',
                textAlign: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 600,
              }}
            >
              {item}
            </div>
          ))}
        </div>
        <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
          Technology overview illustration · Training track
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 600,
            color: 'var(--color-red)',
          }}
        >
          CORE WEB FOUNDATIONS
        </span>
        <Code2 size={18} style={{ color: 'var(--color-navy)' }} aria-hidden="true" />
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.45rem',
        }}
      >
        {['HTML5', 'CSS3', 'JavaScript'].map((item) => (
          <div
            key={item}
            style={{
              padding: '0.55rem 0.3rem',
              borderRadius: '4px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-elevated)',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 600,
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
        Web standards illustration · Training track
      </span>
    </div>
  );
}

export function CertificationCard({ cert, index, onViewCertificate }) {
  return (
    <motion.article
      className="cert-card"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      {cert.hasCertificate ? (
        <button
          type="button"
          className="cert-preview cert-preview--clickable"
          onClick={() => onViewCertificate(cert)}
          aria-label={`Preview certificate for ${cert.title}`}
        >
          <div className="cert-doc-mock">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  color: 'var(--color-red)',
                }}
              >
                {cert.platform.toUpperCase()}
              </span>
              <Award size={18} style={{ color: 'var(--color-navy)' }} aria-hidden="true" />
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                Certificate of Completion
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {cert.title}
              </div>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--color-navy)',
              }}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Click to preview certificate</span>
            </div>
          </div>
        </button>
      ) : (
        <div className="cert-preview" aria-hidden="true">
          <LearningIllustration type={cert.illustration} />
        </div>
      )}

      <div className="cert-card__body">
        <span
          className={`cert-status ${
            cert.hasCertificate ? 'cert-status--verified' : 'cert-status--learning'
          }`}
        >
          {cert.hasCertificate ? (
            <Award size={13} aria-hidden="true" />
          ) : (
            <BookOpen size={13} aria-hidden="true" />
          )}
          <span>{cert.status}</span>
        </span>

        <div>
          <h3 className="cert-card__title">{cert.title}</h3>
          <p className="cert-card__meta">
            {cert.platform}
            {cert.completionDate ? ` · ${cert.completionDate}` : ''}
          </p>
        </div>

        <p className="cert-card__desc">{cert.description}</p>

        <div className="skill-badges" style={{ marginTop: 'auto' }}>
          {cert.skills.map((skill) => (
            <span key={skill} className="tech-tag">
              {skill}
            </span>
          ))}
        </div>

        {cert.hasCertificate && (
          <div style={{ paddingTop: '0.5rem' }}>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              style={{ width: '100%' }}
              onClick={() => onViewCertificate(cert)}
            >
              <Eye size={15} aria-hidden="true" />
              <span>View Certificate</span>
            </button>
          </div>
        )}

        {cert.completionDate && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--text-secondary)',
            }}
          >
            <Calendar size={13} aria-hidden="true" />
            <span>Completed {cert.completionDate}</span>
          </div>
        )}
      </div>
    </motion.article>
  );
}
