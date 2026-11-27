import { motion } from 'framer-motion';
import { Compass, Download, GraduationCap, Target, User } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { EducationTimeline } from './EducationTimeline';

const ABOUT_IMAGE_SRC = null;

export function AboutSection() {
  return (
    <section id="about" className="section section--alt" aria-labelledby="about-section-heading">
      <div className="container">
        <SectionHeading
          id="about-section-heading"
          eyebrow="About Me"
          title="About Me"
          subtitle="A little about my journey."
        />

        <div className="about-grid">
          <motion.div
            className="about-aside"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
          >
            <div className="about-portrait">
              <div className="about-portrait__box">
                {ABOUT_IMAGE_SRC ? (
                  <img
                    src={ABOUT_IMAGE_SRC}
                    alt={`${PROFILE.fullName}`}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '6px' }}
                  />
                ) : (
                  <>
                    <span className="about-portrait__initials" aria-hidden="true">
                      SM
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                      {PROFILE.fullName}
                    </span>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {PROFILE.role} · {PROFILE.shortLocation}
                    </span>
                  </>
                )}
              </div>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                style={{ width: '100%' }}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="about-story"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <div className="about-block">
              <h3 id="about-heading" className="about-block__heading">
                <User size={18} aria-hidden="true" />
                <span>Introduction</span>
              </h3>
              <p>{PROFILE.about.intro}</p>
            </div>

            <div className="about-block">
              <h3 className="about-block__heading">
                <Compass size={18} aria-hidden="true" />
                <span>Developer Journey</span>
              </h3>
              <p>{PROFILE.about.journey}</p>
            </div>

            <div className="goal-callout">
              <h3 className="about-block__heading">
                <Target size={18} aria-hidden="true" />
                <span>Career Goal</span>
              </h3>
              <p>{PROFILE.about.careerGoal}</p>
            </div>
          </motion.div>
        </div>

        <div className="education-wrapper">
          <h3 className="sub-heading">
            <GraduationCap size={22} aria-hidden="true" />
            <span>Education</span>
          </h3>
          <EducationTimeline />
        </div>
      </div>
    </section>
  );
}
