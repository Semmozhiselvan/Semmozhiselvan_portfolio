import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { SkillCategory } from './SkillCategory';
import { SPRING_SNAPPY } from '../utils/motion';

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState('all');
  const prefersReduced = useReducedMotion();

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
          <motion.button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            className={`filter-pill ${selectedId === 'all' ? 'filter-pill--active' : ''}`}
            onClick={() => setSelectedId('all')}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            {selectedId === 'all' && (
              <motion.span
                layoutId="skills-filter-bg"
                className="filter-pill__bg"
                transition={SPRING_SNAPPY}
                aria-hidden="true"
              />
            )}
            <span className="filter-pill__label">
              All Categories ({SKILL_CATEGORIES.length})
            </span>
          </motion.button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedId === category.id;
            return (
              <motion.button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
                onClick={() => setSelectedId(category.id)}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={SPRING_SNAPPY}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-bg"
                    className="filter-pill__bg"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                )}
                <span className="filter-pill__label">{category.shortLabel}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div className="skills-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => (
              <SkillCategory key={category.id} category={category} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
