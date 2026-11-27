import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { CertificationCard } from './CertificationCard';

/**
 * To display a scanned image/PDF preview of your LinkedIn Learning certificate:
 * Import the image file from `src/assets/` and assign it to `CERTIFICATE_IMAGE_SRC`.
 */
const CERTIFICATE_IMAGE_SRC = null;

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState(null);
  const dialogRef = useRef(null);

  const openCertificate = (cert) => {
    setSelectedCert(cert);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCert && dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  // Fallback light-dismiss for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedCert(null);
    };

    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);

      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  return (
    <section
      id="certifications"
      className="section section--alt"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <SectionHeading
          id="certifications-heading"
          eyebrow="Credentials & Learning"
          title="Certifications & Technical Training"
          subtitle="Verified credentials alongside structured self-directed and hands-on technical learning."
        />

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={index}
              onViewCertificate={openCertificate}
            />
          ))}
        </div>

        <motion.aside
          className="beyond-card"
          aria-labelledby="beyond-coding-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <p className="beyond-card__eyebrow">
              <Trophy
                size={13}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
              />
              {PROFILE.beyondCoding.subtitle}
            </p>
            <h3 id="beyond-coding-title" className="beyond-card__title">
              {PROFILE.beyondCoding.title}
            </h3>
            <p className="beyond-card__desc">{PROFILE.beyondCoding.description}</p>
          </div>

          <div className="beyond-traits" aria-label="Personal highlights">
            {PROFILE.beyondCoding.highlights.map((trait) => (
              <span key={trait} className="skill-badge">
                {trait}
              </span>
            ))}
          </div>
        </motion.aside>
      </div>

      {/* Native top-layer modal dialog for Spring Boot Certificate preview */}
      <dialog
        ref={dialogRef}
        className="cert-dialog"
        closedby="any"
        aria-labelledby="cert-dialog-title"
      >
        {selectedCert && (
          <div className="cert-dialog__inner">
            <div className="cert-dialog__header">
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.3rem' }}>
                  {selectedCert.platform}
                </span>
                <h1 id="cert-dialog-title" className="cert-dialog__title">
                  {selectedCert.title}
                </h1>
              </div>

              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close certificate preview"
                autoFocus
              >
                <X size={16} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            {CERTIFICATE_IMAGE_SRC ? (
              <img
                src={CERTIFICATE_IMAGE_SRC}
                alt={`${selectedCert.title} certificate from ${selectedCert.platform}`}
                style={{ width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)' }}
              />
            ) : (
              <div className="cert-sheet">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--color-red)',
                    }}
                  >
                    LINKEDIN LEARNING · CERTIFICATE OF COMPLETION
                  </span>
                  <Award size={22} style={{ color: 'var(--color-navy)' }} aria-hidden="true" />
                </div>

                <div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Awarded to
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      fontWeight: 700,
                    }}
                  >
                    {PROFILE.fullName}
                  </p>
                </div>

                <div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Course Completed
                  </p>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{selectedCert.title}</p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-color)',
                    fontSize: '0.88rem',
                  }}
                >
                  <span>
                    <strong>Completion Date:</strong> {selectedCert.completionDate}
                  </span>
                  <span>
                    <strong>Skills:</strong> {selectedCert.skills.join(', ')}
                  </span>
                </div>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Placeholder certificate preview — drop your exported certificate image into{' '}
                  <code>CERTIFICATE_IMAGE_SRC</code> in <code>CertificationsSection.jsx</code> to
                  render the original image scan here.
                </p>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
