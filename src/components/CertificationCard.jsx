import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, Calendar, Code2, Eye, Layers } from 'lucide-react';
import { TiltCard } from './MotionPrimitives';
import {
  EXPRESSIVE_EASE,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  popBadgeItem,
  staggerContainer,
} from '../utils/motion';

function LearningIllustration({ type }) {
  const prefersReduced = useReducedMotion();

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
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.4rem',
          }}
          variants={staggerContainer(0.06, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {['MongoDB', 'Express', 'React', 'Node.js'].map((item) => (
            <motion.div
              key={item}
              variants={popBadgeItem}
              whileHover={prefersReduced ? undefined : { y: -2 }}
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
            </motion.div>
          ))}
        </motion.div>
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
      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.45rem',
        }}
        variants={staggerContainer(0.06, 0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        {['HTML5', 'CSS3', 'JavaScript'].map((item) => (
          <motion.div
            key={item}
            variants={popBadgeItem}
            whileHover={prefersReduced ? undefined : { y: -2 }}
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
          </motion.div>
        ))}
      </motion.div>
      <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
        Web standards illustration · Training track
      </span>
    </div>
  );
}

export function CertificationCard({ cert, index, onViewCertificate }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.42, delay: index * 0.08, ease: EXPRESSIVE_EASE }}
      style={{ height: '100%' }}
    >
      <TiltCard maxTilt={6.5} hoverScale={1.015} glareOpacity={0.14}>
        <article className="cert-card" style={{ height: '100%' }}>
          {cert.hasCertificate ? (
            <button
              type="button"
              className="cert-preview cert-preview--clickable"
              onClick={() => onViewCertificate(cert)}
              aria-label={`Preview certificate for ${cert.title}`}
            >
              <motion.div
                className="cert-doc-mock"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                transition={SPRING_SNAPPY}
              >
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
              </motion.div>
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
                <motion.button
                  type="button"
                  className="btn btn--outline btn--sm"
                  style={{ width: '100%' }}
                  onClick={() => onViewCertificate(cert)}
                  whileHover={prefersReduced ? undefined : { y: -1.5 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                >
                  <Eye size={15} aria-hidden="true" />
                  <span>View Certificate</span>
                </motion.button>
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
        </article>
      </TiltCard>
    </motion.div>
  );
}
