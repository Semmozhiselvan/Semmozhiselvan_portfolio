import { motion } from 'framer-motion';
import {
  Bot,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';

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

  return (
    <motion.article
      className="skill-card"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
    >
      <div className="skill-card__head">
        <div>
          <h3 className="skill-card__title">{category.label}</h3>
          <p className="skill-card__desc">{category.description}</p>
        </div>
        <div className="skill-card__icon" aria-hidden="true">
          <Icon size={18} />
        </div>
      </div>

      <div className="skill-badges" aria-label={`${category.label} technologies`}>
        {category.skills.map((skill) => (
          <span key={skill} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
