import { motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { ContactForm } from './ContactForm';
import { TiltCard } from './MotionPrimitives';
import {
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from '../utils/motion';

export function ContactSection() {
  const prefersReduced = useReducedMotion();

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
          <motion.div
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <div className="contact-info-list">
              <motion.div variants={fadeUpItem}>
                <TiltCard maxTilt={5} hoverScale={1.012} glareOpacity={0.1}>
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
                </TiltCard>
              </motion.div>

              <motion.div variants={fadeUpItem}>
                <TiltCard maxTilt={5} hoverScale={1.012} glareOpacity={0.1}>
                  <div className="contact-info-item">
                    <div className="contact-info-item__icon" aria-hidden="true">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="contact-info-item__label">Location</div>
                      <span className="contact-info-item__value">{PROFILE.location}</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </div>

            <motion.div className="hero__actions" style={{ marginBottom: 0 }} variants={fadeUpItem}>
              <motion.a
                href={`mailto:${PROFILE.email}`}
                className="btn btn--accent"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={SPRING_SNAPPY}
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email Me</span>
              </motion.a>
              <motion.a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={SPRING_SNAPPY}
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                transition={SPRING_SNAPPY}
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </motion.a>
            </motion.div>
          </motion.div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
