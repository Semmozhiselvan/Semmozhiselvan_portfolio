import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';
import { SPRING_SNAPPY } from '../utils/motion';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  return (
    <section id="projects" className="section section--alt" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Some applications and digital solutions I've worked on."
        />

        <div className="projects-toolbar">
          <div className="skills-tabs" role="tablist" aria-label="Filter projects by category" style={{ marginBottom: 0 }}>
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-bg"
                      className="filter-pill__bg"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                    />
                  )}
                  <span className="filter-pill__label">{category}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.span
            key={filteredProjects.length}
            className="projects-count"
            aria-live="polite"
            initial={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </motion.span>
        </div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
