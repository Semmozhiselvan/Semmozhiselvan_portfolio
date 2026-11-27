import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  const navigate = useNavigate();
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '480px' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: '5rem',
              fontWeight: 700,
              color: 'var(--color-red)',
              lineHeight: 1,
              marginBottom: '1rem',
            }}
          >
            404
          </span>
          <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>Page not found</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            The page you are looking for does not exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn--outline" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} aria-hidden="true" /> Go Back
            </button>
            <Link to="/" className="btn btn--primary">Go Home</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
