import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/experience';
import { SectionHeading } from './SectionHeading';

export function ExperienceTimeline() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeading
          id="experience-heading"
          eyebrow="Career"
          title="Professional Experience"
          subtitle="Building production SaaS applications, AI-powered workflows, and full-stack business systems."
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {EXPERIENCE.map((item) => (
            <motion.article
              key={item.id}
              className="exp-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
            >
              <div className="exp-card__top">
                <div>
                  <h3 className="exp-card__company">{item.company}</h3>
                  <p className="exp-card__role">{item.role}</p>
                </div>

                <div className="exp-card__meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Calendar size={14} aria-hidden="true" />
                    <span>{item.duration}</span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              <p className="exp-card__desc">{item.description}</p>

              <h4
                style={{
                  fontSize: '0.95rem',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-secondary)',
                  marginBottom: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Briefcase size={15} aria-hidden="true" />
                <span>Key Contributions &amp; Achievements</span>
              </h4>

              <ul className="exp-achievements">
                {item.achievements.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="skill-badges" aria-label="Core stack at 360DegreeInfo">
                {item.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
