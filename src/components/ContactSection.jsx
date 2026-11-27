import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          id="contact-heading"
          eyebrow="Get in Touch"
          title="Let's Build Something Together."
          subtitle="I'm open to opportunities, collaborations, freelance projects, and interesting ideas."
        />

        <div className="contact-grid">
          <div>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-item__icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-info-item__label">Email</div>
                  <a href={`mailto:${PROFILE.email}`} className="contact-info-item__value">
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-item__icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="contact-info-item__label">Location</div>
                  <span className="contact-info-item__value">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="hero__actions" style={{ marginBottom: 0 }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn--accent">
                <Mail size={16} aria-hidden="true" />
                <span>Email Me</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
