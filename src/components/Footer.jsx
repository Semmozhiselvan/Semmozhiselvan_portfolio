import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__name">{PROFILE.fullName}</span>
            <span className="footer__tagline">
              {PROFILE.role} · Designed and developed with passion.
            </span>
          </div>

          <div className="hero__socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="GitHub profile"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-chip"
              aria-label="Send email"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Semmozhiselvan. All rights reserved.</span>
          <button type="button" className="btn btn--outline btn--sm" onClick={scrollToTop}>
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
