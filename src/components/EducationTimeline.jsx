import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/education';
import { EXPRESSIVE_EASE, SPRING_SNAPPY, VIEWPORT_ONCE } from '../utils/motion';

export function EducationTimeline() {
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={timelineRef} className="timeline" role="list" aria-label="Education history">
      {!prefersReduced && (
        <motion.span
          className="timeline__progress"
          style={{ scaleY }}
          aria-hidden="true"
        />
      )}

      {EDUCATION.map((item, idx) => (
        <motion.article
          key={item.id}
          role="listitem"
          className={`timeline-item ${item.isPrimary ? 'timeline-item--featured' : ''}`}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -16, y: 16 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
          whileHover={prefersReduced ? undefined : { x: 4 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.44, delay: idx * 0.08, ease: EXPRESSIVE_EASE }}
        >
          <motion.span
            className="timeline-item__dot"
            aria-hidden="true"
            initial={prefersReduced ? undefined : { scale: 0 }}
            whileInView={prefersReduced ? undefined : { scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ ...SPRING_SNAPPY, delay: idx * 0.08 + 0.1 }}
          />
          <div className="timeline-item__header">
            <div>
              <h4 className="timeline-item__title">{item.degree}</h4>
            </div>
            <span className="timeline-item__badge">{item.highlight}</span>
          </div>

          <div className="timeline-item__meta">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <GraduationCap size={15} aria-hidden="true" />
              <span>{item.institution}</span>
            </span>
            <span>{item.period}</span>
          </div>

          <p className="timeline-item__desc">{item.details}</p>
        </motion.article>
      ))}
    </div>
  );
}
