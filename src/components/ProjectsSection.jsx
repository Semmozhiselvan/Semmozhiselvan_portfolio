import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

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
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="projects-count" aria-live="polite">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </span>
        </div>

        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
