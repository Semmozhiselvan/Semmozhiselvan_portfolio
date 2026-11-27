import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/education';

export function EducationTimeline() {
  return (
    <div className="timeline" role="list" aria-label="Education history">
      {EDUCATION.map((item, idx) => (
        <motion.article
          key={item.id}
          role="listitem"
          className={`timeline-item ${item.isPrimary ? 'timeline-item--featured' : ''}`}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: idx * 0.07 }}
        >
          <span className="timeline-item__dot" aria-hidden="true" />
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
