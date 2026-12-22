import { motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { TiltCard } from './MotionPrimitives';
import { EXPRESSIVE_EASE, SPRING_SNAPPY, popBadgeItem, staggerContainer } from '../utils/motion';

const ICON_MAP = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  languages: Code2,
  tools: Wrench,
  ai: Bot,
  other: Layers,
};

export function SkillCategory({ category, index }) {
  const Icon = ICON_MAP[category.id] || Layers;
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      layout
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.97 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.34, delay: index * 0.045, ease: EXPRESSIVE_EASE }}
      style={{ height: '100%' }}
    >
      <TiltCard maxTilt={6} hoverScale={1.015} glareOpacity={0.12}>
        <article className="skill-card" style={{ height: '100%' }}>
          <div className="skill-card__head">
            <div>
              <h3 className="skill-card__title">{category.label}</h3>
              <p className="skill-card__desc">{category.description}</p>
            </div>
            <motion.div
              className="skill-card__icon"
              aria-hidden="true"
              whileHover={prefersReduced ? undefined : { rotate: 8, scale: 1.08 }}
              transition={SPRING_SNAPPY}
            >
              <Icon size={18} />
            </motion.div>
          </div>

          <motion.div
            className="skill-badges"
            aria-label={`${category.label} technologies`}
            variants={staggerContainer(0.025, 0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {category.skills.map((skill) => (
              <motion.span
                key={skill}
                className="skill-badge"
                variants={popBadgeItem}
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
                transition={SPRING_SNAPPY}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
