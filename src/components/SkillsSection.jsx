import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { SkillCategory } from './SkillCategory';

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Full-stack engineering across modern JavaScript, TypeScript, Java, PHP, relational & NoSQL databases, and AI workflow integration."
        />

        <div className="skills-tabs" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            className={`filter-pill ${selectedId === 'all' ? 'filter-pill--active' : ''}`}
            onClick={() => setSelectedId('all')}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedId === category.id}
              className={`filter-pill ${selectedId === category.id ? 'filter-pill--active' : ''}`}
              onClick={() => setSelectedId(category.id)}
            >
              {category.shortLabel}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => (
              <SkillCategory key={category.id} category={category} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
