import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Camera,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

import myPhoto from '../assets/my photo.jpeg';

/**
 * To replace the profile photo: swap the file at src/assets/my photo.jpeg
 */
const PROFILE_IMAGE_SRC = myPhoto;

export function HeroSection() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const headlines = PROFILE.hero.dynamicHeadlines;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [headlines.length]);

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__fade" aria-hidden="true" />
      <div className="container hero__grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="hero__badges">
            <span className="status-pill">
              <Briefcase size={14} aria-hidden="true" />
              <span>{PROFILE.role}</span>
            </span>
          </div>

          <p className="hero__name">{PROFILE.fullName}</p>
          <h1 className="hero__title">{PROFILE.hero.mainHeading}</h1>

          <div className="hero__dynamic" aria-live="polite">
            <span className="hero__dynamic-prefix" aria-hidden="true">
              &gt;_
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={headlines[headlineIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {headlines[headlineIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="hero__intro">{PROFILE.hero.intro}</p>
          <p className="hero__supporting">{PROFILE.hero.supporting}</p>

          <div className="hero__meta-row">
            <span className="hero__meta-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{PROFILE.shortLocation}</span>
            </span>
            <span className="hero__meta-item">
              <Briefcase size={16} aria-hidden="true" />
              <span>Currently working at {PROFILE.company}</span>
            </span>
          </div>

          {/* Route-based CTAs — no scrollIntoView */}
          <div className="hero__actions">
            <Link to="/projects" className="btn btn--primary">
              <span>Explore My Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--accent"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <Link to="/contact" className="btn btn--outline">
              <span>Contact Me</span>
            </Link>
          </div>

          <div className="hero__socials" aria-label="Social profiles">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-chip">
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="profile-frame"
          aria-label="Developer profile highlight"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="profile-frame__canvas">
            {PROFILE_IMAGE_SRC ? (
              <img
                src={PROFILE_IMAGE_SRC}
                alt={`${PROFILE.fullName} — ${PROFILE.role}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
              />
            ) : (
              <>
                <div className="profile-frame__monogram" aria-hidden="true">
                  SM
                </div>
                <p className="profile-frame__label">Profile Photo Placeholder</p>
                <p className="profile-frame__hint">
                  <Camera
                    size={14}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
                  />
                  Professional portrait will be added here. Ready for drop-in replacement.
                </p>
              </>
            )}
          </div>

          <div className="profile-frame__footer">
            <div className="profile-stat">
              <span className="profile-stat__label">Current Role</span>
              <span className="profile-stat__value">{PROFILE.role}</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat__label">Degree</span>
              <span className="profile-stat__value">B.E. CSE (2025)</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat__label">Focus</span>
              <span className="profile-stat__value">SaaS &amp; AI Apps</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat__label">Location</span>
              <span className="profile-stat__value">{PROFILE.shortLocation}</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
