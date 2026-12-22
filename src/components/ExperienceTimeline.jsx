import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/experience';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './MotionPrimitives';
import {
  EXPRESSIVE_EASE,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  popBadgeItem,
  slideFromLeftItem,
  staggerContainer,
} from '../utils/motion';

export function ExperienceTimeline() {
  const prefersReduced = useReducedMotion();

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
            <motion.div
              key={item.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.985 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: EXPRESSIVE_EASE }}
            >
              <TiltCard maxTilt={3.5} hoverScale={1.006} glareOpacity={0.09}>
                <article className="exp-card">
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

                  <motion.ul
                    className="exp-achievements"
                    variants={staggerContainer(0.05, 0.08)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                  >
                    {item.achievements.map((point) => (
                      <motion.li key={point} variants={slideFromLeftItem}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.div
                    className="skill-badges"
                    aria-label="Core stack at 360DegreeInfo"
                    variants={staggerContainer(0.035, 0.1)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                  >
                    {item.technologies.map((tech) => (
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
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
